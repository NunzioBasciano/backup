import { UseQueryResult } from '@tanstack/react-query';
import NextAuth from 'next-auth';

declare module 'next-auth' {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */

  interface Session {
    user: JWT;
  }
}

declare module 'next-auth/jwt' {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */

  interface JWT {
    success: boolean;
    response: string;
    jti: string;
    requiresOtp: boolean;
  }
}
