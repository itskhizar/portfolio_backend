const { Client } = require('pg');
async function main() {
  const c = new Client({ host:'localhost', port:5432, user:'postgres', password:'khizar0920', database:'portfolio' });
  await c.connect();
  const r = await c.query("SELECT id, title, status, client_id, request_id FROM client_projects");
  console.log('Total client projects in DB:', r.rows.length);
  r.rows.forEach(p => console.log(' id:', p.id, '| title:', p.title, '| status:', p.status, '| request_id:', p.request_id));
  await c.end();
}
main().catch(console.error);
