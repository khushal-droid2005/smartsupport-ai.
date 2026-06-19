const http = require('http');
const data = JSON.stringify({ name: 'Test User', companyName: 'Test Co', email: `test+${Date.now()}@example.com`, password: 'Password123!' });
const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/backend/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};
const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => (body += chunk));
  res.on('end', () => {
    console.log('status', res.statusCode);
    console.log('body', body);
  });
});
req.on('error', (err) => console.error('error', err.message));
req.write(data);
req.end();
