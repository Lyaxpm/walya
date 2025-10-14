import fs from "fs-extra";
import axios from "axios";

const BACKUP_PATH = "./backup/";

export const backupSession = async (sessionId) => {
  const src = `./sessions/${sessionId}`;
  const dest = `${BACKUP_PATH}${sessionId}-${Date.now()}.zip`;

  if (!fs.existsSync(src)) return null;
  await fs.ensureDir(BACKUP_PATH);
  await fs.copy(src, dest);
  return dest;
};

export const restoreSession = async (sessionId, filePath) => {
  const dest = `./sessions/${sessionId}`;
  await fs.ensureDir(dest);
  await fs.copy(filePath, dest);
};

export const sendWebhook = async (event, data) => {
  const webhook = process.env.WEBHOOK_URL;
  if (!webhook) return;
  await axios.post(webhook, { event, data });
};
