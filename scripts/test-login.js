const { Client } = require('pg');
const http = require('http');

async function testLogin(email, password) {
  return new Promise((resolve) => {
    const payload = JSON.stringify({ email, password });
    const options = {
      hostname: 'localhost', port: 3000, path: '/api/v1/auth/login', method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
    };
    const req = http.request(options, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(data) }));
    });
    req.on('error', e => resolve({ error: e.message }));
    req.write(payload); req.end();
  });
}

async function main() {
  // Test a few common passwords
  const passwords = ['admin123', 'Admin123!', 'password', 'admin', 'Admin@123', '123456'];
  
  for (const pw of passwords) {
    const res = await testLogin('admin@portfolio.dev', pw);
    console.log(`Password "${pw}": status=${res.status}, success=${res.body?.success}`);
    if (res.status === 200) {
      console.log('FOUND! Full response structure:');
      console.log('  Keys at res.data level:', Object.keys(res.body));
      if (res.body.data) console.log('  Keys at res.body.data:', Object.keys(res.body.data));
      break;
    }
  }
}
main().catch(console.error);
