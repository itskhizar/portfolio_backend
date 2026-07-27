import { registerAs } from '@nestjs/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import * as path from 'path';
import * as dns from 'node:dns';

// Force Node to prefer IPv4 over IPv6 to prevent ENETUNREACH errors on Railway
try {
  dns.setDefaultResultOrder('ipv4first');
} catch (e) {
  // Ignore if not supported in environment
}

// Custom DNS lookup that explicitly forces family: 4 (IPv4) for node-postgres connections
export function ipv4Lookup(hostname: string, options: any, callback: any) {
  if (typeof options === 'function') {
    callback = options;
    options = {};
  }
  return dns.lookup(hostname, { ...options, family: 4 }, callback);
}

export function sanitizeDatabaseUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) return rawUrl;
  let url = rawUrl.trim();
  if (url.includes('.supabase.co') && !url.includes('.pooler.supabase.com')) {
    url = url.replace(/db\.([a-z0-9]+)\.supabase\.co:5432/g, 'aws-0-ap-southeast-1.pooler.supabase.com:6543');
    url = url.replace(/db\.([a-z0-9]+)\.supabase\.co/g, 'aws-0-ap-southeast-1.pooler.supabase.com');
    if (url.includes('://postgres:')) {
      url = url.replace('://postgres:', '://postgres.tibvbpwzrmtqakmyxywh:');
    }
  }
  if (url.includes('sslmode=')) {
    url = url.replace(/sslmode=[^&]+/g, 'sslmode=no-verify');
  } else {
    url += (url.includes('?') ? '&' : '?') + 'sslmode=no-verify';
  }
  return url;
}

export function getSanitizedDbConfig() {
  let host = process.env.DB_HOST || 'aws-0-ap-southeast-1.pooler.supabase.com';
  let port = parseInt(process.env.DB_PORT || '6543', 10);
  let username = process.env.DB_USERNAME || 'postgres.tibvbpwzrmtqakmyxywh';
  const password = process.env.DB_PASSWORD || 'KhizarSupabase2026!';
  const database = process.env.DB_DATABASE || 'postgres';

  if (host.includes('.supabase.co') && !host.includes('.pooler.supabase.com')) {
    host = 'aws-0-ap-southeast-1.pooler.supabase.com';
    port = 6543;
    if (username === 'postgres') {
      username = 'postgres.tibvbpwzrmtqakmyxywh';
    }
  }

  return { host, port, username, password, database };
}

const rawUrl = process.env.DATABASE_URL;
const sanitizedUrl = sanitizeDatabaseUrl(rawUrl);
const dbFallback = getSanitizedDbConfig();

const baseConfig: DataSourceOptions = {
  type: 'postgres',
  ...(sanitizedUrl
    ? {
        url: sanitizedUrl,
        ssl: { rejectUnauthorized: false },
      }
    : {
        host: dbFallback.host,
        port: dbFallback.port,
        username: dbFallback.username,
        password: dbFallback.password,
        database: dbFallback.database,
        ssl: { rejectUnauthorized: false },
      }),
  extra: {
    lookup: ipv4Lookup,
    ssl: { rejectUnauthorized: false },
  },
  entities: [
    path.join(__dirname, '../modules/**/*.entity{.ts,.js}'),
    path.join(__dirname, '../modules/**/*.entities{.ts,.js}'),
  ],
  migrations: [path.join(__dirname, '../database/migrations/**/*{.ts,.js}')],
  // synchronize is disabled — schema is fully up-to-date.
  // Re-enabling it causes a crash because Postgres 'ADD VALUE' for enums is not
  // transactional and TypeORM will try to re-add already-existing values like 'testing'.
  // Use migrations (npm run migration:run) for any future schema changes.
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
};

export const databaseConfig = registerAs('database', () => ({
  ...baseConfig,
}));

export const AppDataSource = new DataSource(baseConfig);
export default databaseConfig;
