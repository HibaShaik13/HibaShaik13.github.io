import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

const envState: Record<string, number> = {};

function loadFileIfChanged(filePath: string, overrideOnChange: boolean): void {
  if (!fs.existsSync(filePath)) return;
  const mtimeMs = fs.statSync(filePath).mtimeMs;
  const prevMtime = envState[filePath];
  if (prevMtime === undefined) {
    envState[filePath] = mtimeMs;
    dotenv.config({ path: filePath, override: overrideOnChange, quiet: true });
  } else if (mtimeMs !== prevMtime) {
    envState[filePath] = mtimeMs;
    dotenv.config({ path: filePath, override: true, quiet: true });
  }
}

export function loadEnvFiles(): void {
  const envPath = path.join(process.cwd(), '.env');
  const envLocalPath = path.join(process.cwd(), '.env.local');
  loadFileIfChanged(envPath, false);
  loadFileIfChanged(envLocalPath, true);
}

// Initial load on server startup
loadEnvFiles();
