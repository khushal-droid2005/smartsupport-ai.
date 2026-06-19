const http = require('http');
const https = require('https');

function request(options, body = null) {
  return new Promise((resolve) => {
    const req = (options.protocol === 'https:' ? https : http).request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }));
    });
    req.on('error', (error) => resolve({ error: error.message }));
    if (body) {
      req.write(body);
    }
    req.end();
  });
}

async function run() {
  const tests = [
    { name: 'Backend root', url: 'http://localhost:5000/' },
    { name: 'Backend FAQs', url: 'http://localhost:5000/api/faqs' },
    { name: 'Backend Leads', url: 'http://localhost:5000/api/leads' },
    { name: 'Backend Appointments', url: 'http://localhost:5000/api/appointments' },
    { name: 'Backend Conversations', url: 'http://localhost:5000/api/conversations' },
    { name: 'Backend Profile', url: 'http://localhost:5000/api/profile' },
    { name: 'Backend Analytics', url: 'http://localhost:5000/api/analytics' },
    { name: 'Frontend root', url: 'http://localhost:3000/' },
    { name: 'Frontend proxy FAQs', url: 'http://localhost:3000/api/backend/faqs' },
    { name: 'Frontend proxy Leads', url: 'http://localhost:3000/api/backend/leads' },
    { name: 'Frontend proxy Appointments', url: 'http://localhost:3000/api/backend/appointments' },
    { name: 'Frontend proxy Conversations', url: 'http://localhost:3000/api/backend/conversations' },
    { name: 'Frontend proxy Profile', url: 'http://localhost:3000/api/backend/profile' },
    { name: 'Frontend proxy Analytics', url: 'http://localhost:3000/api/backend/analytics' },
  ];

  for (const test of tests) {
    const url = new URL(test.url);
    const result = await request({ method: 'GET', hostname: url.hostname, port: url.port, path: url.pathname + url.search, protocol: url.protocol });
    console.log('---');
    console.log(test.name);
    console.log('URL:', test.url);
    if (result.error) {
      console.log('ERROR:', result.error);
    } else {
      console.log('STATUS:', result.statusCode);
      console.log('BODY:', result.body.slice(0, 1000));
    }
  }

  const paymentTest = {
    name: 'Frontend proxy payment session',
    url: 'http://localhost:3000/api/backend/payments/session',
    body: JSON.stringify({ plan: 'pro' }),
  };
  const url = new URL(paymentTest.url);
  const paymentResult = await request({ method: 'POST', hostname: url.hostname, port: url.port, path: url.pathname, protocol: url.protocol, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(paymentTest.body) } }, paymentTest.body);
  console.log('---');
  console.log(paymentTest.name);
  if (paymentResult.error) {
    console.log('ERROR:', paymentResult.error);
  } else {
    console.log('STATUS:', paymentResult.statusCode);
    console.log('BODY:', paymentResult.body.slice(0, 1000));
  }
}

run().catch((error) => {
  console.error('UNCAUGHT', error);
});
