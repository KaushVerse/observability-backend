import fs from "fs";
import path from "path";

const logDir = path.resolve("src/logs");
const logFile = path.join(logDir, "app.log");

// 🔥 Force-correct filesystem state
if (fs.existsSync(logFile) && fs.lstatSync(logFile).isDirectory()) {
  fs.rmSync(logFile, { recursive: true, force: true });
}

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

if (!fs.existsSync(logFile)) {
  fs.writeFileSync(logFile, "");
}

export default function logger(req, res, next) {
  const log = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  fs.appendFileSync(logFile, log);
  console.log(log.trim());
  next();
}
