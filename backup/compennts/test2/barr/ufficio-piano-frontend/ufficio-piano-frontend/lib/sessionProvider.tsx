'use client';

import { WithChildren } from '@/types';
import { SessionProvider } from 'next-auth/react';

export const NextAuthProvider = ({ children }: WithChildren) => {
  return (
    <SessionProvider refetchOnWindowFocus={false}>{children}</SessionProvider>
  );
};
