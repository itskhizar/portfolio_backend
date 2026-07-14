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

    console.log('--- PROJECT REQUESTS ---');
    const resRequests = await client.query('SELECT id, client_name, client_email, project_title, status, created_at FROM project_requests;');
    console.log(resRequests.rows);

    console.log('\n--- CLIENT PROJECTS ---');
    const resProjects = await client.query('SELECT id, request_id, client_id, title, status, completion_percentage, total_amount, created_at FROM client_projects;');
    console.log(resProjects.rows);

    console.log('\n--- INVOICES ---');
    const resInvoices = await client.query('SELECT id, project_id, client_id, invoice_number, status, total_amount, created_at FROM invoices;');
    console.log(resInvoices.rows);

  } catch (err) {
    console.error(err);
  } finally {
    await client.end();
  }
}

main();
