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
    console.log('Connected to database...');

    // Add plain_password column if it doesn't exist
    await client.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS plain_password TEXT;
    `);
    console.log('✅ plain_password column added (or already exists).');

    // Show current users for verification
    const res = await client.query('SELECT id, name, email, role, is_active FROM users ORDER BY created_at');
    console.log('\nCurrent users:');
    res.rows.forEach(u => {
      console.log(`  [${u.role}] ${u.name} <${u.email}> active=${u.is_active}`);
    });

  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
  }
}

main();
