const http = require('http');
const path = require('path');
const fs = require('fs');


const server = http.createServer((req, res) => {
  if (req.url === '/video') {
    const videoPath = path.join(__dirname, 'video.mp4');
    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;

    res.writeHead(200, {
      'Content-Type': 'video/mp4',
      'Content-Length': fileSize
    });

    const videoStream = fs.createReadStream(videoPath);
    videoStream.pipe(res);
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Go to <a href="/video">/video</a> to stream video</h1>');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
