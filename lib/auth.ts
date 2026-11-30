import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
import { User } from '@/types';

// JWT_SECRET is required. There is no default value on purpose: a known
// secret would let anyone forge an admin token. Generate one with:
//   openssl rand -base64 48
function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET is missing or shorter than 32 characters. Set it in your environment (.env).');
  }
  return secret;
}

export interface TokenPayload {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: '7d' });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, getJwtSecret()) as TokenPayload;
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

  return {
    id: decoded.id,
    name: decoded.name || 'User',
    email: decoded.email || '',
    role: (decoded.role as any) || 'user',
    createdAt: new Date().toISOString()
  };
}

export function requireAdmin(request: NextRequest): { user: User } | { error: string; status: number } {
  const user = getUserFromRequest(request);
  if (!user) {
    return { error: 'Authentication required. Please sign in.', status: 401 };
  }
  if (user.role !== 'admin') {
    return { error: 'Forbidden. Administrator privileges required.', status: 403 };
  }
  return { user };
}

export function requireAuth(request: NextRequest): { user: User } | { error: string; status: number } {
  const user = getUserFromRequest(request);
  if (!user) {
    return { error: 'Authentication required. Please sign in.', status: 401 };
  }
  return { user };
}
