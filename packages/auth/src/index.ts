import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export type JwtPayload = {
  sub: string;
  role: 'user' | 'provider' | 'admin';
  phone: string;
};

export const hashPassword = (plain: string) => bcrypt.hashSync(plain, 10);
export const verifyPassword = (plain: string, hashed: string) => bcrypt.compareSync(plain, hashed);

export function signAccessToken(payload: JwtPayload, secret: string, expiresIn = '7d') {
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyAccessToken(token: string, secret: string): JwtPayload {
  return jwt.verify(token, secret) as JwtPayload;
}

const otpStore = new Map<string, { code: string; expiresAt: number }>();

export function generateOtp(phone: string): string {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore.set(phone, { code, expiresAt: Date.now() + 5 * 60 * 1000 });
  return code;
}

export function verifyOtp(phone: string, code: string): boolean {
  const saved = otpStore.get(phone);
  if (!saved || Date.now() > saved.expiresAt) return false;
  return saved.code === code;
}
