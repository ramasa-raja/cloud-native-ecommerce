const http = require("http");

const PORT = process.env.PORT || 3002;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({ service: "order-service", status: "healthy" }));
    return;
  }

  if (req.url === "/orders") {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        service: "order-service",
        orders: [
          { id: 101, userId: 1, productId: 1, status: "confirmed" },
          { id: 102, userId: 2, productId: 2, status: "pending" },
        ],
      })
    );
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(PORT, () => {
  console.log(`order-service running on port ${PORT}`);
});
