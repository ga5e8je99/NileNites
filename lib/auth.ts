import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
import { db } from './db';
import { User } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET || 'nilenites-luxury-hotel-booking-secret-key-2026';

export interface TokenPayload {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

export function getUserFromRequest(request: NextRequest): User | null {
  let token: string | null = null;

  // 1. Check Bearer header
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  }

  // 2. Check Cookie
  if (!token) {
    token = request.cookies.get('token')?.value || null;
  }

  if (!token) return null;

  const decoded = verifyToken(token);
  if (!decoded || !decoded.id) return null;

  const user = db.findUserById(decoded.id);
  if (!user) return null;

  // Do not expose password
  const { password, ...safeUser } = user;
  return safeUser as User;
}
