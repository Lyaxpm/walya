import dotenv from "dotenv";
dotenv.config();

export const apiAuth = (req, res, next) => {
  const key = req.headers["x-api-key"];
  if (key !== process.env.API_KEY)
    return res.status(401).json({ status: false, message: "Invalid API key" });
  next();
};
