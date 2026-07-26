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

// Parse DATABASE_URL if provided (Supabase production connection string)
function parseConnectionUrl(url: string): Partial<DataSourceOptions> {
  if (!url) return {};
  try {
    const parsed = new URL(url);
    return {
      host: parsed.hostname,
      port: parseInt(parsed.port || '5432', 10),
      username: parsed.username,
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ''),
      ssl: { rejectUnauthorized: false },
    };
  } catch {
    return {};
  }
}

const databaseUrl = process.env.DATABASE_URL;
const urlOptions = databaseUrl ? parseConnectionUrl(databaseUrl) : {};

const baseConfig: DataSourceOptions = {
  type: 'postgres',
  host: (urlOptions as any).host || process.env.DB_HOST || 'localhost',
  port: (urlOptions as any).port || parseInt(process.env.DB_PORT || '5432', 10),
  username: (urlOptions as any).username || process.env.DB_USERNAME || 'postgres',
  password: (urlOptions as any).password || process.env.DB_PASSWORD || 'khizar0920',
  database: (urlOptions as any).database || process.env.DB_DATABASE || 'portfolio',
  ...(urlOptions as any).ssl ? { ssl: (urlOptions as any).ssl } : {},
  entities: [
    path.join(__dirname, '../modules/**/*.entity{.ts,.js}'),
    path.join(__dirname, '../modules/**/*.entities{.ts,.js}'),
  ],
  migrations: [path.join(__dirname, '../database/migrations/**/*{.ts,.js}')],
  synchronize: true,
  logging: process.env.NODE_ENV === 'development',
};

export const databaseConfig = registerAs('database', () => ({
  ...baseConfig,
}));

export const AppDataSource = new DataSource(baseConfig);
export default databaseConfig;
