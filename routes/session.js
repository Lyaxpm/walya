import express from "express";
import { createSession, listSessions, backupNow } from "../controllers/sessionController.js";
import { apiAuth } from "../middleware/auth.js";

const router = express.Router();
router.post("/session/create", apiAuth, createSession);
router.get("/session/list", apiAuth, listSessions);
router.post("/session/backup", apiAuth, backupNow);
export default router;

