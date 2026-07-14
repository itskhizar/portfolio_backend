const { Client } = require('pg');

async function main() {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'khizar0920',
    database: 'portfolio',
  });
  await client.connect();
  try {
    await client.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'invoices' AND column_name = 'discount_amount'
        ) THEN
          ALTER TABLE invoices ADD COLUMN discount_amount DECIMAL(10,2) NOT NULL DEFAULT 0;
          RAISE NOTICE 'Column discount_amount added.';
        ELSE
          RAISE NOTICE 'Column discount_amount already exists.';
        END IF;
      END $$;
    `);
    console.log('Migration 003 completed successfully.');
  } catch (err) {
    console.error('Migration error:', err.message);
  } finally {
    await client.end();
  }
}

main();
