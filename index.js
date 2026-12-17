const http = require('http');
const port = process.env.PORT || 3000;

http.createServer(function (req, res) {
  res.end('Hello from GitHub Actions!\n');
}).listen(port, function () {
  console.log('Server running on port ' + port);
});
