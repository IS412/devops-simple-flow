const http = require("http");
const os = require("os");

const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || "ubuntu-arm64";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "UP", uptime: process.uptime() }));
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      message: "DevOps Simple Flow is running!",
      environment: APP_ENV,
      hostname: os.hostname(),
      arch: os.arch(),
      timestamp: new Date().toISOString(),
    })
  );
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on port ${PORT}`);
});
