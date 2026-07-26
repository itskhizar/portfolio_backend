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

const databaseUrl = process.env.DATABASE_URL;

const baseConfig: DataSourceOptions = {
  type: 'postgres',
  ...(databaseUrl
    ? {
        url: databaseUrl,
        ssl: { rejectUnauthorized: false },
      }
    : {
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || 'KhizarSupabase2026!',
        database: process.env.DB_DATABASE || 'portfolio',
      }),
  extra: {
    lookup: ipv4Lookup,
  },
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
