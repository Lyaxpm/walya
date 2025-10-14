import makeWASocket, {
  DisconnectReason,
  useMultiFileAuthState,
  fetchLatestBaileysVersion
} from "@whiskeysockets/baileys";
import P from "pino";
import fs from "fs-extra";
import { sendWebhook } from "./backup.js";

const sessions = {};

export const startSession = async (sessionId, qrCallback) => {
  const { state, saveCreds } = await useMultiFileAuthState(`./sessions/${sessionId}`);
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    printQRInTerminal: true,
    auth: state,
    logger: P({ level: "silent" })
  });

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) qrCallback(qr);

    if (connection === "open") {
      sessions[sessionId] = sock;
      console.log(`✅ Session ${sessionId} connected`);
      sendWebhook("session_connected", { sessionId });
    }

    if (connection === "close") {
      const reason = lastDisconnect?.error?.output?.statusCode;
      if (reason === DisconnectReason.loggedOut) {
        fs.removeSync(`./sessions/${sessionId}`);
      }
      console.log(`❌ Session ${sessionId} disconnected, reconnecting...`);
      sendWebhook("session_disconnected", { sessionId });
      setTimeout(() => startSession(sessionId, qrCallback), 5000);
    }
  });

  sock.ev.on("messages.upsert", async (msgUpdate) => {
    const msg = msgUpdate.messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const sender = msg.key.remoteJid;
    const text = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
    console.log(`📥 ${sender}: ${text}`);

    sendWebhook("message_received", { sessionId, sender, text });
  });

  sock.ev.on("creds.update", saveCreds);

  return sock;
};

export const getSession = (id) => sessions[id];
