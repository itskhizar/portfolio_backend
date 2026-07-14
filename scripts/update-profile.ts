import { execSync } from 'child_process';
import * as path from 'path';

/**
 * Updates profile contact details in the database.
 * Run: npx ts-node scripts/update-profile.ts
 */
async function main() {
  // Dynamic import for typeorm without full nest bootstrap
  const { Client } = require('pg');
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'khizar0920',
    database: process.env.DB_DATABASE || 'portfolio',
  });

  await client.connect();

  const result = await client.query(
    `UPDATE profile SET
      full_name = $1,
      location = $2,
      email_public = $3,
      whatsapp_number = $4,
      updated_at = NOW()
    WHERE id = (SELECT id FROM profile LIMIT 1)
    RETURNING id, full_name, location, email_public, whatsapp_number`,
    [
      'Khizar',
      'Mandian, Abbottabad, Pakistan',
      'devworkspace3300@gmail.com',
      '923328912706',
    ],
  );

  console.log('Profile updated:', result.rows[0] || 'No profile row found');
  await client.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
