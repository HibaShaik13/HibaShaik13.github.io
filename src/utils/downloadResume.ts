export const RESUME_PDF_URL = '/assets/aistudio/Shaik_Hiba_resume_6829c215.pdf';
export const RESUME_DOWNLOAD_FILENAME = 'Hiba_Tharunnum_Shaik_Resume.pdf';

export async function downloadResume(): Promise<void> {
  const apiBase = import.meta.env.VITE_API_BASE_URL || '';
  const candidates = [
    RESUME_PDF_URL,
    `${apiBase}/api/resume/download`,
  ];

  for (const url of candidates) {
    try {
      const response = await fetch(url);
      if (!response.ok) continue;
      const blob = await response.blob();
      const pdfBlob =
        blob.type === 'application/pdf'
          ? blob
          : new Blob([blob], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(pdfBlob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = RESUME_DOWNLOAD_FILENAME;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 2000);
      return;
    } catch {
      // Try next candidate
    }
  }
}
