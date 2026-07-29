import dotenv from "dotenv";
import http from "http";

import app from "./app.js";

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

const httpServer = http.createServer(app);

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});