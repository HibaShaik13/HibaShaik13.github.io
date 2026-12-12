import { Router, Request, Response } from 'express';
import nodemailer from 'nodemailer';
import { PORTFOLIO_DATA } from '../data/portfolioData.js';
import { loadEnvFiles } from '../config/env.js';

export const contactRouter = Router();

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  emailSent: boolean;
}

// In-memory store for messages sent via portfolio
const messages: ContactMessage[] = [];

const EMAIL_REGEX = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const HEADER_INJECTION_REGEX = /[\r\n\0]/;
const PLACEHOLDER_USERS = new Set(['your-email@gmail.com', 'example@gmail.com']);
const PLACEHOLDER_PASSWORDS = new Set(['your-app-password', 'your_app_password']);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeDisplayName(name: string): string {
  return name.replace(/["\\<>]/g, '').trim() || 'Portfolio Visitor';
}

function getSmtpConfig() {
  loadEnvFiles();

  const recipientEmail = (
    process.env.EMAIL_RECEIVER ||
    process.env.CONTACT_EMAIL ||
    PORTFOLIO_DATA.profile.email
  ).trim();

  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const parsedPort = Number(process.env.SMTP_PORT);
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 587;
  const isSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.trim().toLowerCase() === 'true'
      : port === 465;

  const smtpUser = process.env.SMTP_USER ? process.env.SMTP_USER.trim() : undefined;
  const smtpPass = process.env.SMTP_PASS ? process.env.SMTP_PASS.replace(/\s+/g, '') : undefined;

  const isPlaceholderUser = !smtpUser || PLACEHOLDER_USERS.has(smtpUser.toLowerCase());
  const isPlaceholderPass = !smtpPass || PLACEHOLDER_PASSWORDS.has(smtpPass.toLowerCase());

  return {
    recipientEmail,
    smtpHost,
    port,
    isSecure,
    smtpUser,
    smtpPass,
    isConfigured: Boolean(smtpUser && smtpPass && !isPlaceholderUser && !isPlaceholderPass),
    isPlaceholderUser,
    isPlaceholderPass
  };
}

export function logSmtpConfigStatus(): void {
  const cfg = getSmtpConfig();
  const userStatus = !cfg.smtpUser
    ? 'NOT SET'
    : cfg.isPlaceholderUser
      ? `PLACEHOLDER (${cfg.smtpUser})`
      : cfg.smtpUser;
  const passStatus = !cfg.smtpPass
    ? 'NOT SET'
    : cfg.isPlaceholderPass
      ? 'PLACEHOLDER'
      : 'CONFIGURED';

  console.log(
    `[Contact SMTP Config] host=${cfg.smtpHost} port=${cfg.port} secure=${cfg.isSecure} user=${userStatus} pass=${passStatus} receiver=${cfg.recipientEmail}`
  );
  if (!cfg.isConfigured) {
    console.warn(
      '[Contact SMTP Config] Warning: SMTP_USER and/or SMTP_PASS are missing or still set to placeholder values. Contact form emails will fail until valid credentials are set in .env.'
    );
  }
}

async function withTimeout<T>(promise: Promise<T>, ms: number, errorMessage: string): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(errorMessage)), ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}

contactRouter.post('/contact', async (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body || {};

    if (!name || typeof name !== 'string' || name.trim() === '') {
      res.status(400).json({ success: false, error: 'Name is required' });
      return;
    }

    if (HEADER_INJECTION_REGEX.test(name)) {
      res.status(400).json({ success: false, error: 'Invalid characters in name' });
      return;
    }

    if (name.trim().length > 100) {
      res.status(400).json({ success: false, error: 'Name must be 100 characters or fewer' });
      return;
    }

    if (!email || typeof email !== 'string') {
      res.status(400).json({ success: false, error: 'A valid email address is required' });
      return;
    }

    if (HEADER_INJECTION_REGEX.test(email) || !EMAIL_REGEX.test(email.trim()) || email.trim().length > 254) {
      res.status(400).json({ success: false, error: 'A valid email address is required' });
      return;
    }

    if (subject !== undefined && typeof subject !== 'string') {
      res.status(400).json({ success: false, error: 'Invalid subject format' });
      return;
    }

    if (typeof subject === 'string' && HEADER_INJECTION_REGEX.test(subject)) {
      res.status(400).json({ success: false, error: 'Invalid characters in subject' });
      return;
    }

    const trimmedSubject =
      typeof subject === 'string' && subject.trim() !== ''
        ? subject.trim()
        : 'Portfolio Contact Form Message';

    if (trimmedSubject.length > 200) {
      res.status(400).json({ success: false, error: 'Subject must be 200 characters or fewer' });
      return;
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      res.status(400).json({ success: false, error: 'Message must be at least 5 characters long' });
      return;
    }

    if (message.trim().length > 5000) {
      res.status(400).json({ success: false, error: 'Message must be 5000 characters or fewer' });
      return;
    }

    const newMessage: ContactMessage = {
      id: `msg_${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      subject: trimmedSubject,
      message: message.trim(),
      createdAt: new Date().toISOString(),
      emailSent: false
    };

    messages.push(newMessage);
    console.log(
      `[Contact API] New message received id=${newMessage.id} from="${newMessage.name}" <${newMessage.email}> subject="${newMessage.subject}"`
    );

    const cfg = getSmtpConfig();

    if (!cfg.isConfigured || !cfg.smtpUser || !cfg.smtpPass) {
      const reason = cfg.isPlaceholderUser
        ? 'SMTP_USER is missing or still set to placeholder (your-email@gmail.com)'
        : cfg.isPlaceholderPass
          ? 'SMTP_PASS is missing or still set to placeholder'
          : 'SMTP credentials are missing';
      console.error(`[Contact API] Email delivery aborted: ${reason}`);
      res.status(503).json({
        success: false,
        error: 'Email service is not configured on the server. Please configure valid SMTP credentials or email directly.'
      });
      return;
    }

    if (!EMAIL_REGEX.test(cfg.recipientEmail) || HEADER_INJECTION_REGEX.test(cfg.recipientEmail)) {
      console.error(`[Contact API] Invalid EMAIL_RECEIVER configuration: ${cfg.recipientEmail}`);
      res.status(500).json({
        success: false,
        error: 'Email service recipient configuration is invalid.'
      });
      return;
    }

    const transporter = nodemailer.createTransport({
      host: cfg.smtpHost,
      port: cfg.port,
      secure: cfg.isSecure,
      requireTLS: !cfg.isSecure && cfg.port === 587,
      auth: {
        user: cfg.smtpUser,
        pass: cfg.smtpPass
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000
    });

    console.log(
      `[Contact API] Verifying SMTP connection (${cfg.smtpHost}:${cfg.port}, secure=${cfg.isSecure}, user=${cfg.smtpUser})...`
    );

    try {
      await withTimeout(
        transporter.verify(),
        12000,
        'SMTP verification timed out after 12 seconds'
      );
      console.log('[Contact API] SMTP connection and authentication verified.');
    } catch (verifyError: any) {
      console.error('[Contact API] SMTP verification failed:', {
        code: verifyError?.code,
        responseCode: verifyError?.responseCode,
        command: verifyError?.command,
        message: verifyError?.message
      });
      res.status(502).json({
        success: false,
        error: 'Unable to authenticate with the email server. Please try again later or email directly.'
      });
      return;
    }

    const safeDisplayName = sanitizeDisplayName(newMessage.name);
    const safeHtmlName = escapeHtml(newMessage.name);
    const safeHtmlEmail = escapeHtml(newMessage.email);
    const safeHtmlSubject = escapeHtml(newMessage.subject);
    const safeHtmlMessage = escapeHtml(newMessage.message);

    const mailOptions = {
      from: {
        name: `${safeDisplayName} via Portfolio`,
        address: cfg.smtpUser
      },
      to: cfg.recipientEmail,
      replyTo: {
        name: safeDisplayName,
        address: newMessage.email
      },
      subject: `[Portfolio Contact] ${newMessage.subject}`,
      text:
        `You received a new message from your portfolio contact form:\n\n` +
        `Name: ${newMessage.name}\n` +
        `Email: ${newMessage.email}\n` +
        `Subject: ${newMessage.subject}\n\n` +
        `Message:\n${newMessage.message}\n\n` +
        `Sent at: ${new Date().toLocaleString()}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #080d1a; color: #f1f5f9; border-radius: 16px; border: 1px solid rgba(168,85,247,0.3);">
          <div style="border-bottom: 2px solid #334155; padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #c084fc; margin: 0 0 6px 0; font-size: 20px;">📬 New Message from Portfolio</h2>
            <p style="color: #94a3b8; margin: 0; font-size: 13px;">Someone filled out the contact form on your portfolio website.</p>
          </div>
          <div style="margin-bottom: 16px;">
            <p style="margin: 6px 0;"><strong style="color: #38bdf8;">Name:</strong> ${safeHtmlName}</p>
            <p style="margin: 6px 0;"><strong style="color: #38bdf8;">Email:</strong> <a href="mailto:${safeHtmlEmail}" style="color: #a855f7; text-decoration: none;">${safeHtmlEmail}</a></p>
            <p style="margin: 6px 0;"><strong style="color: #38bdf8;">Subject:</strong> ${safeHtmlSubject}</p>
          </div>
          <div style="padding: 16px; background-color: #030712; border-left: 4px solid #a855f7; border-radius: 8px; margin-top: 16px;">
            <p style="margin: 0; white-space: pre-wrap; font-size: 14px; line-height: 1.6; color: #e2e8f0;">${safeHtmlMessage}</p>
          </div>
          <div style="margin-top: 24px; padding-top: 12px; border-top: 1px solid #1e293b; font-size: 11px; color: #64748b; text-align: center;">
            Received on ${new Date().toLocaleString()} • Portfolio Contact Service
          </div>
        </div>
      `
    };

    try {
      console.log(`[Contact API] Submitting email via SMTP to ${cfg.recipientEmail}...`);
      const info = await withTimeout(
        transporter.sendMail(mailOptions),
        15000,
        'SMTP email send timed out after 15 seconds'
      );

      const accepted = Array.isArray(info.accepted) ? info.accepted : [];
      const rejected = Array.isArray(info.rejected) ? info.rejected : [];

      console.log(
        `[Contact API] SMTP send result: messageId=${info.messageId} accepted=${JSON.stringify(accepted)} rejected=${JSON.stringify(rejected)} response="${info.response}"`
      );

      if (accepted.length === 0 || rejected.length > 0) {
        res.status(502).json({
          success: false,
          error: 'The mail server did not accept the message for delivery. Please try again later.'
        });
        return;
      }

      newMessage.emailSent = true;
      res.status(200).json({
        success: true,
        message: 'Thank you for reaching out! Your message has been sent successfully.',
        data: newMessage
      });
      return;
    } catch (emailError: any) {
      console.error('[Contact API] SMTP sendMail failed:', {
        code: emailError?.code,
        responseCode: emailError?.responseCode,
        command: emailError?.command,
        message: emailError?.message
      });
      res.status(502).json({
        success: false,
        error: 'Failed to deliver your message via email. Please try again later or email directly.'
      });
      return;
    }
  } catch (error) {
    console.error('[Contact API Error]:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message. Please try again later.'
    });
  }
});

contactRouter.get('/contact/messages', (_req: Request, res: Response) => {
  res.json({
    total: messages.length,
    messages
  });
});
