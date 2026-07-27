const { Client } = require('pg');

async function updateResumeUrl() {
  const client = new Client({
    host: 'aws-0-ap-southeast-1.pooler.supabase.com',
    port: 5432,
    user: 'postgres.tibvbpwzrmtqakmyxywh',
    password: 'KhizarSupabase2026!',
    database: 'postgres',
    ssl: { rejectUnauthorized: false }
  });

  await client.connect();
  await client.query("UPDATE public.profile SET resume_url = '/Khizar_Ahmad_Resume.pdf';");
  console.log('Profile resume_url successfully updated to /Khizar_Ahmad_Resume.pdf');
  await client.end();
}

updateResumeUrl().catch(console.error);
