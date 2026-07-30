const { Client } = require('pg');
const c = new Client({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'khizar0920',
  database: 'portfolio'
});

async function main() {
  await c.connect();
  const r = await c.query("SELECT column_name, is_nullable, data_type FROM information_schema.columns WHERE table_name='services'");
  console.log('services columns nullability:', r.rows);
  await c.end();
}

main().catch(console.error);
