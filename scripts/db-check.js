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
    console.log('Connected to DB successfully!');

    // 1. List tables
    const resTables = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name;
    `);
    
    console.log('\nTables found in database:');
    if (resTables.rows.length === 0) {
      console.log('No tables found!');
    } else {
      for (const row of resTables.rows) {
        // Get row count for each table
        const resCount = await client.query(`SELECT COUNT(*) FROM "${row.table_name}";`);
        console.log(`- ${row.table_name}: ${resCount.rows[0].count} rows`);
      }
    }
  } catch (err) {
    console.error('Error connecting or running query:', err);
  } finally {
    await client.end();
  }
}

main();
