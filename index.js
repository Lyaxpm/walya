import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { createServer } from "http";
import messageRoutes from "./routes/message.js";
import sessionRoutes from "./routes/session.js";

dotenv.config();
const app = express();
const server = createServer(app);
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use("/api", sessionRoutes);
app.use("/api", messageRoutes);

app.get("/", (req, res) => {
  res.json({ status: true, message: "WhatsApp API is running." });
});

server.listen(PORT, () => console.log(`🚀 Server ready on port ${PORT}`));
