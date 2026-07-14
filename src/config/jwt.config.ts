import { registerAs } from '@nestjs/config';

export const jwtConfig = registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'portfolio_super_secret_access_key_2026_!',
  refreshSecret: process.env.JWT_REFRESH_SECRET || 'portfolio_super_secret_refresh_key_2026_!',
  accessExpiration: process.env.JWT_ACCESS_EXPIRATION || '15m',
  refreshExpiration: process.env.JWT_REFRESH_EXPIRATION || '7d',
}));

export default jwtConfig;
