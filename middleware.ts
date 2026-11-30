import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose/jwt/verify';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // JWT_SECRET is required (no default value, see lib/auth.ts).
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET || JWT_SECRET.length < 32) {
    return NextResponse.json(
      { error: 'Server configuration error: JWT_SECRET is not set.' },
      { status: 500 }
    );
  }
  const secretKey = new TextEncoder().encode(JWT_SECRET);

  const isAdminApi = pathname.startsWith('/api/admin');

  // 1. Strict Admin API Protection
  if (isAdminApi) {
    let token = req.cookies.get('token')?.value;
    if (!token) {
      const authHeader = req.headers.get('authorization');
      if (authHeader?.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized: Authentication required to access administrative APIs' },
        { status: 401 }
      );
    }

    try {
      const { payload } = await jwtVerify(token, secretKey);
      if (payload.role !== 'admin') {
        return NextResponse.json(
          { error: 'Forbidden: Administrator privileges required' },
          { status: 403 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: 'Unauthorized: Invalid or expired token' },
        { status: 401 }
      );
    }
  }

  // 2. Admin page and user dashboard protection
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) {
    let token = req.cookies.get('token')?.value;
    if (!token) {
      const authHeader = req.headers.get('authorization');
      if (authHeader?.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }

    if (!token) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      const { payload } = await jwtVerify(token, secretKey);
      if (pathname.startsWith('/admin') && payload.role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    } catch {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('redirect', pathname);
      const res = NextResponse.redirect(loginUrl);
      res.cookies.delete('token');
      return res;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/admin/:path*',
    '/dashboard/:path*',
    '/admin/:path*'
  ],
};
