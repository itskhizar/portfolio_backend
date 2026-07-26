const { Client } = require('pg');
const c = new Client({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'khizar0920',
  database: 'portfolio'
});

async function main() {
  await c.connect();

  console.log('--- Seeding Portfolio Projects ---');
  const projCheck = await c.query('SELECT COUNT(*) FROM portfolio_projects');
  if (parseInt(projCheck.rows[0].count) === 0) {
    await c.query(`
      INSERT INTO portfolio_projects (
        id, is_published, is_featured, display_order, created_at, updated_at, 
        tech_stack, title, short_description, full_description, 
        live_url, github_url, thumbnail_url, gallery_urls, category, likes_count
      ) VALUES 
        (
          gen_random_uuid(), true, true, 1, NOW(), NOW(), 
          ARRAY['React', 'NestJS', 'PostgreSQL', 'Redis', 'Docker'], 
          'E-Commerce SaaS Core', 
          'An enterprise multi-tenant storefront platform designed for high-concurrency environments.', 
          'The E-Commerce SaaS Core is a production-grade multi-tenant e-commerce system built from first principles. It isolates data per tenant using row-level policies at the database layer and delivers sub-150ms catalog response times through Redis caching.',
          'https://demo.com', 'https://github.com', 
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCrUIS0yA_99eeQhfUERggcOtlYzYoVZ8Z9MC_Z7YL0wO9QWf_EXcMJhBBIVWp4rd-JovEHiHlP1rrdDstgNJIFfIeRoCdJ6B5oqdaHzHQI-vFML9CY1OHdN99dZDCFD4mzsSWdDD5P52hlrbvxFc_kpTHIvMgnYnrHI7Mt7c405OvSo1ODt2yQ1KvDK5rWk55y37Sx20118I8KgXAMeMoe_kpZR3lJgcTb-ARQuOjPG7EvpKUNW3-npOM9rZXcXdZ14AFsgpXD8kY8', 
          ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuCrUIS0yA_99eeQhfUERggcOtlYzYoVZ8Z9MC_Z7YL0wO9QWf_EXcMJhBBIVWp4rd-JovEHiHlP1rrdDstgNJIFfIeRoCdJ6B5oqdaHzHQI-vFML9CY1OHdN99dZDCFD4mzsSWdDD5P52hlrbvxFc_kpTHIvMgnYnrHI7Mt7c405OvSo1ODt2yQ1KvDK5rWk55y37Sx20118I8KgXAMeMoe_kpZR3lJgcTb-ARQuOjPG7EvpKUNW3-npOM9rZXcXdZ14AFsgpXD8kY8'],
          'SaaS', 1240
        ),
        (
          gen_random_uuid(), true, false, 2, NOW(), NOW(), 
          ARRAY['Go', 'gRPC', 'Docker', 'Kubernetes'], 
          'Nexus Gateway', 
          'A high-throughput API orchestration layer designed for 99.99% uptime with automated circuit breaking.', 
          'Nexus Gateway is a lightweight, scalable API gateway built in Go. It supports automated rate limiting, authentication verification, and distributed request tracing.',
          'https://demo.com', 'https://github.com', 
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDo5cxJKG0gwKRjBvlmLHiuereHmYGnY9V_Ald5NA_oozvAmN6jaSEUk11CFeZphSu3_n6-MD2vFpBpA2swFO4vuzL2W37ZbeURGw8copt1A1bpQ1zgg6OoKPKQZcoM2qTKIVyfQYOeCrBz6XVIiC_9-0DPprFTN4YnNVGCiRE3qYyw1lJpLz0NQqSEVEldY9Vj0RxXTu8sTIfI3tHKB_QQyNfVj7GEBiGRit6FUQktd8L0QUeifmyU4tmKIY5NQ4P9t3pXEut95mky', 
          ARRAY[]::text[],
          'API', 856
        ),
        (
          gen_random_uuid(), true, true, 3, NOW(), NOW(), 
          ARRAY['React', 'TypeScript', 'Shopify', 'GraphQL'], 
          'NeonSync Store', 
          'Mobile-first biometric payment gateway with end-to-end encrypted transaction routing.', 
          'NeonSync is a mobile-first Shopify-powered storefront designed for high-velocity e-commerce with real-time inventory sync, payment gateway integration, and conversion-optimized UX.',
          'https://demo.com', 'https://github.com', 
          'https://lh3.googleusercontent.com/aida-public/AB6AXuABHWTzezVojVT6j7xGtSNrF1FgozLY_9SCe1A2eeVIg0KD8ZLMK0mcGC6EL0tQe_7Z_t2ivEqttKqHtcqJc1xoYrPnQM7BPxDStTWZ4VIaRGJULyQSyHNr7Xd9nlEePWf6LvGze8PgJyC0_ZbC8Z-qO0a1nZ4JU-dh9PJg4vUK6jASRpljUGnr3yPLHuUnJSJCX7aPxTu1AAgobmUDQTDXkfzGpH4Ps7_XW0ow2A3T2s0DbvtLoeIAVxKdeUp_oUKjpDHfwUSevY1-', 
          ARRAY[]::text[],
          'E-Commerce', 215
        )
    `);
    console.log('Seeded projects successfully.');
  } else {
    console.log('Projects already exist in database.');
  }

  console.log('--- Seeding Client Reviews ---');
  const revCheck = await c.query('SELECT COUNT(*) FROM project_reviews');
  if (parseInt(revCheck.rows[0].count) === 0) {
    await c.query(`
      INSERT INTO project_reviews (
        id, reviewer_name, reviewer_email, project_category, rating, review_text, status, created_at, updated_at
      ) VALUES 
        (
          gen_random_uuid(), 'Marcus Thorne', 'marcus@cloudscale.com', 'CTO, CloudScale', 5,
          'Khizar''s ability to translate our abstract requirements into a high-performance system was exceptional. The codebase is clean, the deployment was flawless, and the performance exceeds expectations.',
          'approved', NOW(), NOW()
        ),
        (
          gen_random_uuid(), 'Sarah Chen', 'sarah@fintechx.com', 'Founder, Fintech-X', 5,
          'Exceptional attention to detail in the API architecture. Best full-stack developer we have worked with. Delivered ahead of schedule with thorough documentation.',
          'approved', NOW(), NOW()
        ),
        (
          gen_random_uuid(), 'David Miller', 'david@cloudscale.com', 'VP Product, Cloud Scale', 5,
          'Delivered a complex multi-tenant system ahead of schedule. The code quality is outstanding and the deployment pipeline is solid. Highly recommend for SaaS projects.',
          'approved', NOW(), NOW()
        )
    `);
    console.log('Seeded reviews successfully.');
  } else {
    console.log('Reviews already exist in database.');
  }

  await c.end();
}

main().catch(e => { console.error(e); c.end(); });
