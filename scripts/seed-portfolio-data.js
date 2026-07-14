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

  console.log('--- Seeding Services ---');
  // Get active categories to link services
  const catRes = await c.query('SELECT id, name FROM service_categories ORDER BY display_order ASC');
  if (catRes.rows.length > 0) {
    const webDevCat = catRes.rows.find(cat => cat.name.toLowerCase().includes('web'));
    const apiDevCat = catRes.rows.find(cat => cat.name.toLowerCase().includes('api'));

    const webId = webDevCat ? webDevCat.id : catRes.rows[0].id;
    const apiId = apiDevCat ? apiDevCat.id : catRes.rows[0].id;

    // Check if services are already seeded
    const svcCheck = await c.query('SELECT COUNT(*) FROM services');
    if (parseInt(svcCheck.rows[0].count) === 0) {
      await c.query(`
        INSERT INTO services (id, category_id, is_active, price_from, display_order, name, description, icon_url)
        VALUES 
          (gen_random_uuid(), $1, true, 4500, 1, 'Full-Stack Web App Development', 'Custom, pixel-perfect, responsive web applications engineered from scratch using React, Next.js, and Node.js.', 'terminal'),
          (gen_random_uuid(), $1, true, 8000, 2, 'SaaS Architecture & Development', 'Scalable multi-tenant platforms built with connection pooling, tenant isolation, Stripe payments, and clean APIs.', 'settings_input_component'),
          (gen_random_uuid(), $2, true, 2500, 3, 'High-Performance API Design', 'Low-latency REST and GraphQL APIs designed with input validation, NestJS, and robust caching models.', 'api')
      `, [webId, apiId]);
      console.log('Seeded services successfully.');
    } else {
      console.log('Services already exist in database.');
    }
  }

  console.log('--- Seeding Blog Posts ---');
  const blogCheck = await c.query('SELECT COUNT(*) FROM blog_posts');
  if (parseInt(blogCheck.rows[0].count) === 0) {
    await c.query(`
      INSERT INTO blog_posts (id, is_published, published_at, views_count, created_at, updated_at, tags, title, slug, content, excerpt, cover_image_url)
      VALUES 
        (gen_random_uuid(), true, NOW(), 342, NOW(), NOW(), ARRAY['NestJS', 'PostgreSQL', 'Architecture'], 'Building Scalable Multi-Tenant SaaS with NestJS', 'nestjs-saas-architecture', '## Introduction\n\nBuilding a multi-tenant SaaS application requires careful consideration of data isolation, performance, and security. In this article, we explore the architectural patterns that make NestJS an ideal choice.\n\n## Schema-per-Tenant vs Row-Level Security\n\nThe two dominant approaches to multi-tenancy each have distinct trade-offs. Schema-per-tenant provides the strongest isolation but adds operational complexity. Row-level security (RLS) in PostgreSQL is a powerful middle ground that provides isolation at the database level without schema sprawl.', 'A deep dive into tenant isolation, database partitioning, and row-level security in PostgreSQL.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrUIS0yA_99eeQhfUERggcOtlYzYoVZ8Z9MC_Z7YL0wO9QWf_EXcMJhBBIVWp4rd-JovEHiHlP1rrdDstgNJIFfIeRoCdJ6B5oqdaHzHQI-vFML9CY1OHdN99dZDCFD4mzsSWdDD5P52hlrbvxFc_kpTHIvMgnYnrHI7Mt7c405OvSo1ODt2yQ1KvDK5rWk55y37Sx20118I8KgXAMeMoe_kpZR3lJgcTb-ARQuOjPG7EvpKUNW3-npOM9rZXcXdZ14AFsgpXD8kY8'),
        (gen_random_uuid(), true, NOW(), 189, NOW(), NOW(), ARRAY['React', 'Performance', 'Frontend'], 'Modern React State Management in 2026', 'react-state-management-2026', '## Introduction\n\nState management in React continues to evolve. In this post, we compare the dominant patterns: Context, Zustand, and Redux with modern benchmarks.\n\n## Summary\n\nFor most applications, Zustand provides the best developer experience and performance, while Redux remains dominant in complex legacy systems.', 'Comparing dominant state management patterns in modern React applications with benchmarks.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDo5cxJKG0gwKRjBvlmLHiuereHmYGnY9V_Ald5NA_oozvAmN6jaSEUk11CFeZphSu3_n6-MD2vFpBpA2swFO4vuzL2W37ZbeURGw8copt1A1bpQ1zgg6OoKPKQZcoM2qTKIVyfQYOeCrBz6XVIiC_9-0DPprFTN4YnNVGCiRE3qYyw1lJpLz0NQqSEVEldY9Vj0RxXTu8sTIfI3tHKB_QQyNfVj7GEBiGRit6FUQktd8L0QUeifmyU4tmKIY5NQ4P9t3pXEut95mky')
    `);
    console.log('Seeded blog posts successfully.');
  } else {
    console.log('Blog posts already exist in database.');
  }

  console.log('--- Checking Journey Milestones ---');
  const journeyCheck = await c.query('SELECT COUNT(*) FROM journey_milestones');
  console.log('Milestones count in database:', journeyCheck.rows[0].count);

  await c.end();
}

main().catch(e => { console.error(e); c.end(); });
