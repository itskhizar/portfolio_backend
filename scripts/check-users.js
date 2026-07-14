const { Client } = require('pg');
async function main() {
  const c = new Client({ host:'localhost', port:5432, user:'postgres', password:'khizar0920', database:'portfolio' });
  await c.connect();
  // Get all columns in users table
  const cols = await c.query("SELECT column_name FROM information_schema.columns WHERE table_name='users'");
  console.log('users columns:', cols.rows.map(x=>x.column_name).join(', '));
  // Get admin users
  const r = await c.query("SELECT id, email, role, name FROM users WHERE role='admin' LIMIT 3");
  console.log('Admin users:');
  r.rows.forEach(u => console.log(' email:', u.email, '| role:', u.role, '| name:', u.name));
  await c.end();
}
main().catch(console.error);
