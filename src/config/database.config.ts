import { registerAs } from '@nestjs/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import * as path from 'path';

export const databaseConfig = registerAs('database', () => ({
  type: 'postgres' as const,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'khizar0920',
  database: process.env.DB_DATABASE || 'portfolio',
  entities: [
    path.join(__dirname, '../modules/**/*.entity{.ts,.js}'),
    path.join(__dirname, '../modules/**/*.entities{.ts,.js}'),
  ],
  migrations: [path.join(__dirname, '../database/migrations/**/*{.ts,.js}')],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
}));

const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'khizar0920',
  database: process.env.DB_DATABASE || 'portfolio',
  entities: [
    path.join(__dirname, '../modules/**/*.entity{.ts,.js}'),
    path.join(__dirname, '../modules/**/*.entities{.ts,.js}'),
  ],
  migrations: [path.join(__dirname, '../database/migrations/**/*{.ts,.js}')],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
};

export const AppDataSource = new DataSource(dataSourceOptions);
export default databaseConfig;
