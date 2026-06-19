const http = require('http');
function check(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        resolve({ url, statusCode: res.statusCode, body });
      });
    });
    req.on('error', (error) => {
      resolve({ url, error: error.message });
    });
  });
}

(async () => {
  const urls = ['http://localhost:5000/', 'http://localhost:5000/api/faqs', 'http://localhost:3000/api/backend/faqs'];
  for (const url of urls) {
    const result = await check(url);
    console.log(JSON.stringify(result));
  }
})();
