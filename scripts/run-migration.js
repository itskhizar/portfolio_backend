const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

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
    console.log('Connected to DB!');

    const migrationPath = path.join(__dirname, '../migrations/001_project_pipeline_fixes.sql');
    const sql = fs.readFileSync(migrationPath, 'utf8');
    
    console.log('Running migration SQL...');
    await client.query(sql);
    console.log('Migration executed successfully!');
  } catch (err) {
    console.error('Migration failed:', err);
  } finally {
    await client.end();
  }
}

main();
