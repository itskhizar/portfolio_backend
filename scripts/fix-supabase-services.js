// Script to check and fix the production Supabase services table
// This runs against the production DATABASE_URL from .env.production

const { Client } = require('pg');
require('dotenv').config({ path: '.env.production' });

const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:KhizarSupabase2026!@db.tibvbpwzrmtqakmyxywh.supabase.co:5432/postgres';

async function main() {
  const client = new Client({
    connectionString: DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await client.connect();
    console.log('✅ Connected to production Supabase!');

    // 1. Check current services table columns and nullability
    const colsRes = await client.query(`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = 'services'
      ORDER BY ordinal_position
    `);
    console.log('\n📋 Current services table columns:');
    colsRes.rows.forEach(r => {
      console.log(`  ${r.column_name} (${r.data_type}) | nullable: ${r.is_nullable} | default: ${r.column_default}`);
    });

    // 2. Check if delivery_days exists
    const hasDeliveryDays = colsRes.rows.some(r => r.column_name === 'delivery_days');
    const categoryIdNullable = colsRes.rows.find(r => r.column_name === 'category_id')?.is_nullable === 'YES';

    console.log(`\n🔍 delivery_days column exists: ${hasDeliveryDays}`);
    console.log(`🔍 category_id is nullable: ${categoryIdNullable}`);

    // 3. Apply fixes if needed
    if (!hasDeliveryDays) {
      console.log('\n🔧 Adding delivery_days column...');
      await client.query('ALTER TABLE services ADD COLUMN IF NOT EXISTS delivery_days INT;');
      console.log('✅ delivery_days column added!');
    } else {
      console.log('✅ delivery_days column already exists.');
    }

    if (!categoryIdNullable) {
      console.log('\n🔧 Making category_id nullable...');
      await client.query('ALTER TABLE services ALTER COLUMN category_id DROP NOT NULL;');
      console.log('✅ category_id is now nullable!');
    } else {
      console.log('✅ category_id is already nullable.');
    }

    // 4. Test insert with minimal payload to confirm it works
    console.log('\n🧪 Testing minimal service insert...');
    const testRes = await client.query(`
      INSERT INTO services (name, is_active, display_order)
      VALUES ('__test_service_delete_me__', false, 999)
      RETURNING id, name
    `);
    const testId = testRes.rows[0].id;
    console.log(`✅ Test insert successful! id=${testId}`);

    // Clean up
    await client.query(`DELETE FROM services WHERE id = $1`, [testId]);
    console.log('✅ Test record cleaned up.');

    console.log('\n🎉 Production database is ready for service creation!');
  } catch (err) {
    console.error('❌ Error:', err.message);
    console.error(err);
  } finally {
    await client.end();
  }
}

main();
