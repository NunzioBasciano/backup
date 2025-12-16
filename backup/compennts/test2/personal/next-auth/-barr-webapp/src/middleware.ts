import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { getSession } from "next-auth/react";

// Rotte pubbliche (non richiedono autenticazione)
const publicRoutes = [
  '/login',
  '/otp',
  '/forgot-password',
  '/reset-password',
  '/',
]

// Rotte protette (richiedono autenticazione)
const protectedRoutes = [
  '/dashboard',
  '/profile',
]

function isProtectedRoute(pathname: string): boolean {
  return protectedRoutes.some(route => pathname.startsWith(route))
}

function isPublicRoute(pathname: string): boolean {
  return publicRoutes.some(route => pathname === route || (route !== '/' && pathname.startsWith(route)))
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  console.log('Middleware chiamato per:', pathname);
  
  const token = await getToken({ 
    req: request, 
    secret: process.env.AUTH_SECRET 
  });

  const session = await getSession();
  console.log('session: ', session?.user?.email);
  
  console.log('Token presente:', !!token);
  
  // Se c'è una sessione attiva e l'utente cerca di accedere al login, reindirizza alla dashboard
  if (token && (pathname === "/login" || pathname === "/otp")) {
    console.log('Utente autenticato su /login, redirect alla dashboard');
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Se non c'è una sessione attiva e l'utente cerca di accedere a OTP, reindirizza alla login
  if (!token && pathname === "/otp") {
    console.log('Utente non autenticato, redirect alla login');
    return NextResponse.redirect(new URL("/login", request.url));
  }
  
  // Se la rotta è pubblica, permetti l'accesso
  if (isPublicRoute(pathname)) {
    console.log('Rotta pubblica, accesso consentito');
    return NextResponse.next();
  }
  
  // Se la rotta è protetta e non c'è token, reindirizza al login
  if (isProtectedRoute(pathname) && !token) {
    console.log('Rotta protetta senza autenticazione, redirect al login');
    return NextResponse.redirect(new URL("/login", request.url));
  }
  
  // Per tutte le altre rotte, permetti l'accesso (comportamento di default)
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|trpc|_next|_vercel|.*\\.|public\\/).*)'],
};