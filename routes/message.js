import express from "express";
import { sendMessage } from "../controllers/messageController.js";
import { apiAuth } from "../middleware/auth.js";

const router = express.Router();
router.post("/send-message", apiAuth, sendMessage);
export default router;
