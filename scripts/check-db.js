const { Client } = require('pg');
async function main() {
  const c = new Client({ host:'localhost', port:5432, user:'postgres', password:'khizar0920', database:'portfolio' });
  await c.connect();
  const r = await c.query("SELECT column_name FROM information_schema.columns WHERE table_name='invoices'");
  console.log('invoices columns:', r.rows.map(x => x.column_name).join(', '));
  await c.end();
}
main().catch(console.error);
