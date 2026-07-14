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
  for (const table of ['services', 'blog_posts']) {
    const r = await c.query('SELECT column_name, data_type FROM information_schema.columns WHERE table_name=$1', [table]);
    console.log(table + ':', r.rows.map(x => `${x.column_name} (${x.data_type})`).join(', '));
  }
  await c.end();
}

main().catch(e => console.error(e));
