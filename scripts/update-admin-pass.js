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
    const hash = '$2b$12$eb25yHx5bwoePdLzAb9tRulYj.s4Fxb5bBB3FzDgm.iqrGzP/RQJ6'; // admin123
    const res = await client.query(
      `UPDATE users SET password_hash = $1 WHERE email = 'admin@portfolio.dev'`,
      [hash]
    );
    console.log('Admin password updated successfully!', res.rowCount);
  } catch (err) {
    console.error(err);
  } finally {
    await client.end();
  }
}

main();
