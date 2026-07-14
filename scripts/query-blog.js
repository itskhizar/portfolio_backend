const { Client } = require('pg');

async function main() {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'khizar0920',
    database: 'portfolio',
  });

  try {
    await client.connect();
    const res = await client.query('SELECT id, title, slug, is_published, published_at FROM blog_posts;');
    console.log('Blog posts in database:');
    console.log(res.rows);
  } catch (err) {
    console.error(err);
  } finally {
    await client.end();
  }
}

main();
