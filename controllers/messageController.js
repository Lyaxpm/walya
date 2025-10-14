import { response } from "../utils/response.js";
import { getSession } from "../utils/baileys.js";
import fs from "fs-extra";

export const sendMessage = async (req, res) => {
  const { sessionId, number, message } = req.body;
  const sock = getSession(sessionId);
  if (!sock) return response(res, false, "Session not found");

  try {
    const jid = number.includes("@s.whatsapp.net") ? number : `${number}@s.whatsapp.net`;
    await sock.sendMessage(jid, { text: message });
    response(res, true, "Message sent");
  } catch (e) {
    response(res, false, "Failed", e.message);
  }
};
