const { Client } = require('pg');
const crypto = require('crypto');

async function main() {
  const c = new Client({ host:'localhost', port:5432, user:'postgres', password:'khizar0920', database:'portfolio' });
  await c.connect();

  console.log('Fetching all accepted project requests...');
  const reqs = await c.query("SELECT * FROM project_requests WHERE status='accepted'");
  console.log(`Found ${reqs.rows.length} accepted requests.`);

  for (const req of reqs.rows) {
    // Check if client project exists
    const projCheck = await c.query("SELECT id FROM client_projects WHERE request_id = $1", [req.id]);
    if (projCheck.rows.length === 0) {
      console.log(`Missing client_project for accepted request: "${req.project_title}" (ID: ${req.id})`);
      
      // Get or create user (check all including deleted)
      let userId = req.created_user_id;
      if (!userId) {
        const userCheck = await c.query("SELECT id, is_deleted FROM users WHERE LOWER(email) = LOWER($1)", [req.client_email.trim()]);
        if (userCheck.rows.length > 0) {
          userId = userCheck.rows[0].id;
          console.log(`Found existing user: ${req.client_email} (ID: ${userId}), is_deleted: ${userCheck.rows[0].is_deleted}`);
          if (userCheck.rows[0].is_deleted) {
            console.log(`Restoring deleted user account...`);
            await c.query("UPDATE users SET is_deleted = false, is_active = true WHERE id = $1", [userId]);
          }
        } else {
          // Create new client user
          console.log(`Creating client user for ${req.client_email}`);
          const newUserId = crypto.randomUUID();
          const passHash = '$2b$10$jZ7R42z33rJqH/N6.u4v3O.D0b3eH49N30iH4938.q235235'; // temporary hash
          await c.query(
            "INSERT INTO users (id, name, email, password_hash, role, is_active, first_login_complete, credentials_sent, is_deleted, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())",
            [newUserId, req.client_name, req.client_email.trim(), passHash, 'client', true, false, false, false]
          );
          userId = newUserId;
        }
        
        // Update request's created_user_id
        await c.query("UPDATE project_requests SET created_user_id = $1 WHERE id = $2", [userId, req.id]);
      }

      // Create client project
      const projectId = crypto.randomUUID();
      console.log(`Creating client project for "${req.project_title}" (Project ID: ${projectId}, Client ID: ${userId})`);
      await c.query(
        "INSERT INTO client_projects (id, request_id, client_id, title, description, status, completion_percentage, is_published_to_portfolio, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())",
        [projectId, req.id, userId, req.project_title, req.project_description || '', 'accepted', 0, false]
      );
    } else {
      console.log(`Client project already exists for accepted request: "${req.project_title}"`);
    }
  }

  await c.end();
  console.log('Database repair completed.');
}
main().catch(console.error);
