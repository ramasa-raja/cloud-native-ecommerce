const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({
      service: 'user-service',
      status: 'healthy'
    }));
  } else {
    res.writeHead(404, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({error: 'Route not found'}));
  }
});

server.listen(3000, '0.0.0.0', () => {
  console.log('User Service running on port 3000');
});
