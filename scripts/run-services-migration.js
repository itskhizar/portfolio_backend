const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

async function main() {
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'khizar0920',
    database: process.env.DB_DATABASE || 'portfolio',
  });

  try {
    await client.connect();
    console.log('Connected to DB for services migration!');
    const migrationPath = path.join(__dirname, '../migrations/004_services_delivery_days_and_nullable_category.sql');
    const sql = fs.readFileSync(migrationPath, 'utf8');
    await client.query(sql);
    console.log('Services migration executed successfully!');
  } catch (err) {
    console.error('Migration error:', err.message);
  } finally {
    await client.end();
  }
}

main();
