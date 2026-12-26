const http = require("http");

const PORT = process.env.PORT || 3003;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200);
    return res.end(JSON.stringify({ status: "ok", service: "payment-service" }));
  }

  if (req.url === "/payments" && req.method === "GET") {
    res.writeHead(200);
    return res.end(
      JSON.stringify({
        service: "payment-service",
        payments: [
          { id: "PAY-101", orderId: "ORD-1", amount: 1499, status: "COMPLETED" },
        ],
      })
    );
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(PORT, () => {
  console.log(`payment-service running on port ${PORT}`);
});
