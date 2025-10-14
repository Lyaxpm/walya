import { response } from "../utils/response.js";
import { startSession, getSession } from "../utils/baileys.js";
import { backupSession } from "../utils/backup.js";

export const createSession = async (req, res) => {
  const { sessionId } = req.body;
  if (!sessionId) return response(res, false, "sessionId required");

  await startSession(sessionId, (qr) => console.log("QR:", qr));
  response(res, true, "Session started, scan QR to connect");
};

export const listSessions = async (req, res) => {
  const active = Object.keys((await import("../utils/baileys.js")).sessions);
  response(res, true, "Active sessions", active);
};

export const backupNow = async (req, res) => {
  const { sessionId } = req.body;
  const path = await backupSession(sessionId);
  if (!path) return response(res, false, "No session found");
  response(res, true, "Backup success", { path });
};
