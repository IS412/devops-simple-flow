const http = require("http");
const os = require("os");

const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || "ubuntu-arm64";
const VERSION = "1.2.0";

let totalRequests = 0;

const server = http.createServer((req, res) => {
  totalRequests++;

  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({ status: "UP", version: VERSION, uptime: process.uptime() })
    );
  }

  if (req.url === "/metrics") {
    const mem = process.memoryUsage().rss;
    res.writeHead(200, { "Content-Type": "text/plain; version=0.0.4" });
    return res.end(
      [
        "# HELP app_requests_total Total HTTP requests received",
        "# TYPE app_requests_total counter",
        `app_requests_total ${totalRequests}`,
        "# HELP app_uptime_seconds Application uptime in seconds",
        "# TYPE app_uptime_seconds gauge",
        `app_uptime_seconds ${process.uptime().toFixed(2)}`,
        "# HELP app_memory_rss_bytes Resident Set Size memory in bytes",
        "# TYPE app_memory_rss_bytes gauge",
        `app_memory_rss_bytes ${mem}`,
      ].join("\n") + "\n"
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
      totalRequests,
      timestamp: new Date().toISOString(),
    })
  );
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on port ${PORT} (v${VERSION})`);
});
