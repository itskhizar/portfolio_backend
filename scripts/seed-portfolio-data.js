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
  // Get all active categories
  const catRes = await c.query('SELECT id, name, slug FROM service_categories ORDER BY display_order ASC');
  if (catRes.rows.length > 0) {
    // Check if services are already seeded
    const svcCheck = await c.query('SELECT COUNT(*) FROM services');
    if (parseInt(svcCheck.rows[0].count) === 0) {
      const getCat = (slug) => catRes.rows.find(cat => cat.slug === slug);

      const webDev = getCat('web-development');
      const wordpress = getCat('wordpress');
      const shopify = getCat('shopify');
      const mobileApp = getCat('mobile-app');
      const apiDev = getCat('api-development');
      const uiux = getCat('ui-ux-design');
      const saas = getCat('saas');
      const ecommerce = getCat('e-commerce');

      const services = [
        { catId: webDev?.id, name: 'Full-Stack Web App Development', desc: 'Custom, pixel-perfect, responsive web applications engineered from scratch using React, Next.js, and Node.js.', icon: 'web', price: 4500 },
        { catId: webDev?.id, name: 'SaaS Architecture & Development', desc: 'Scalable multi-tenant platforms built with connection pooling, tenant isolation, Stripe payments, and clean APIs.', icon: 'cloud', price: 8000 },
        { catId: apiDev?.id, name: 'High-Performance API Design', desc: 'Low-latency REST and GraphQL APIs designed with input validation, NestJS, and robust caching models.', icon: 'api', price: 2500 },
        { catId: wordpress?.id, name: 'WordPress Development', desc: 'Custom WordPress themes, plugins, and headless CMS architectures for fast, SEO-ready content sites.', icon: 'article', price: 1200 },
        { catId: shopify?.id, name: 'Shopify Store Setup', desc: 'Full Shopify storefront setup with custom themes, app integrations, and conversion-optimized product pages.', icon: 'shopping_bag', price: 1500 },
        { catId: mobileApp?.id, name: 'Mobile App Development', desc: 'Native-feel iOS and Android applications built with React Native for speed, performance, and app-store readiness.', icon: 'smartphone', price: 5000 },
        { catId: uiux?.id, name: 'UI/UX Design & Prototyping', desc: 'High-fidelity Figma designs and interactive prototypes that prioritize conversion, clarity, and aesthetic excellence.', icon: 'palette', price: 1800 },
        { catId: saas?.id, name: 'SaaS Product Engineering', desc: 'End-to-end SaaS products with authentication, billing, dashboards, and tenant management from zero to production.', icon: 'rocket_launch', price: 9500 },
        { catId: ecommerce?.id, name: 'E-Commerce Platform', desc: 'Custom e-commerce platforms with inventory management, order tracking, and secure payment processing.', icon: 'shopping_cart', price: 3500 },
      ].filter(s => s.catId);

      for (let i = 0; i < services.length; i++) {
        const s = services[i];
        await c.query(`
          INSERT INTO services (id, category_id, is_active, price_from, display_order, name, description, icon_url)
          VALUES (gen_random_uuid(), $1, true, $2, $3, $4, $5, $6)
        `, [s.catId, s.price, i + 1, s.name, s.desc, s.icon]);
      }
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
        (gen_random_uuid(), true, NOW(), 342, NOW(), NOW(), ARRAY['NestJS', 'PostgreSQL', 'Architecture'], 'Building Scalable Multi-Tenant SaaS with NestJS', 'nestjs-saas-architecture', '## Introduction

Building a multi-tenant SaaS application requires careful consideration of data isolation, performance, and security. In this article, we explore the architectural patterns that make NestJS an ideal choice.

## Schema-per-Tenant vs Row-Level Security

The two dominant approaches to multi-tenancy each have distinct trade-offs. Schema-per-tenant provides the strongest isolation but adds operational complexity. Row-level security (RLS) in PostgreSQL is a powerful middle ground that provides isolation at the database level without schema sprawl.

## Conclusion

NestJS combined with TypeORM and PostgreSQL RLS creates an ideal foundation for scalable multi-tenant applications.', 'A deep dive into tenant isolation, database partitioning, and row-level security in PostgreSQL.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrUIS0yA_99eeQhfUERggcOtlYzYoVZ8Z9MC_Z7YL0wO9QWf_EXcMJhBBIVWp4rd-JovEHiHlP1rrdDstgNJIFfIeRoCdJ6B5oqdaHzHQI-vFML9CY1OHdN99dZDCFD4mzsSWdDD5P52hlrbvxFc_kpTHIvMgnYnrHI7Mt7c405OvSo1ODt2yQ1KvDK5rWk55y37Sx20118I8KgXAMeMoe_kpZR3lJgcTb-ARQuOjPG7EvpKUNW3-npOM9rZXcXdZ14AFsgpXD8kY8'),
        (gen_random_uuid(), true, NOW(), 189, NOW(), NOW(), ARRAY['React', 'Performance', 'Frontend'], 'Modern React State Management in 2026', 'react-state-management-2026', '## Introduction

State management in React continues to evolve. In this post, we compare the dominant patterns: Context, Zustand, and Redux with modern benchmarks.

## Comparison

Zustand offers the simplest API with minimal boilerplate. Context works well for small apps. Redux remains dominant in legacy enterprise systems.

## Summary

For most applications, Zustand provides the best developer experience and performance.', 'Comparing dominant state management patterns in modern React applications with benchmarks.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDo5cxJKG0gwKRjBvlmLHiuereHmYGnY9V_Ald5NA_oozvAmN6jaSEUk11CFeZphSu3_n6-MD2vFpBpA2swFO4vuzL2W37ZbeURGw8copt1A1bpQ1zgg6OoKPKQZcoM2qTKIVyfQYOeCrBz6XVIiC_9-0DPprFTN4YnNVGCiRE3qYyw1lJpLz0NQqSEVEldY9Vj0RxXTu8sTIfI3tHKB_QQyNfVj7GEBiGRit6FUQktd8L0QUeifmyU4tmKIY5NQ4P9t3pXEut95mky')
    `);
    console.log('Seeded blog posts successfully.');
  } else {
    console.log('Blog posts already exist in database.');
  }

  await c.end();
}

main().catch(e => { console.error(e); c.end(); });
