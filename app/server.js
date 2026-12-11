const http = require("http");
const os = require("os");

const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || "ubuntu-arm64";
const VERSION = "1.1.0";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({ status: "UP", version: VERSION, uptime: process.uptime() })
    );
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      message: "DevOps Simple Flow is running!",
      version: VERSION,
      environment: APP_ENV,
      hostname: os.hostname(),
      arch: os.arch(),
      timestamp: new Date().toISOString(),
    })
  );
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on port ${PORT} (v${VERSION})`);
});
