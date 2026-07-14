export interface JwtPayload {
  sub: string;
  email: string;
  role: 'admin' | 'client';
  firstLoginComplete?: boolean;
}
