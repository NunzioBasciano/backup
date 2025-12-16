import { withAuth } from 'next-auth/middleware';
import { NextRequest, NextResponse } from 'next/server';

export default withAuth(
  function middleware(req: NextRequest) {
    const token = (req as any).nextauth?.token;

    if (
      req.nextUrl.pathname.startsWith('/registry') &&
      (req as any).nextauth.token?.user_data.level_id === 3
    ) {
      return NextResponse.rewrite(new URL('/login', req.url));
    }

    if (
      (req.nextUrl.pathname.startsWith('/services-page') &&
        (req as any).nextauth.token?.user_data.level_id === 2) ||
      (req as any).nextauth.token?.user_data.level_id === 3
    ) {
      return NextResponse.rewrite(new URL('/login', req.url));
    }

    if (
      (req.nextUrl.pathname === '/' &&
        (req as any).nextauth.token?.user_data.level_id === 2) ||
      (req as any).nextauth.token?.user_data.level_id === 3
    ) {
      return NextResponse.redirect(new URL('/projects', req.url));
    }

    if (
      (req.nextUrl.pathname.startsWith('/voucher') &&
        (req as any).nextauth.token?.user_data.level_id === 1) ||
      (req as any).nextauth.token?.user_data.level_id === 3
    ) {
      return NextResponse.rewrite(new URL('/login', req.url));
    }

    if (!token) {
      console.log('Utente non autenticato');
    }
  },
  {
    pages: {
      signIn: '/login',
    },
  },
);

export const config = {
  matcher: ['/((?!setPassword|otp|.*\\.|public\\/).*)'],
};
