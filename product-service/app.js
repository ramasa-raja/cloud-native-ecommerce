const http = require("http");

const products = [
  { id: 1, name: "Laptop", price: 65000 },
  { id: 2, name: "Wireless Earbuds", price: 2500 },
  { id: 3, name: "Mechanical Keyboard", price: 4500 }
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({ service: "product-service", status: "healthy" }));
  } else if (req.url === "/products") {
    res.writeHead(200);
    res.end(JSON.stringify({ service: "product-service", products }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

const PORT = 3001;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Product Service running on port ${PORT}`);
});
