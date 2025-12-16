import axiosAuth from '@/lib/axiosAuth';
import { NextAuthOptions } from 'next-auth';
import { cookies } from 'next/headers';

// Extend the User type to include requiresOtp
declare module 'next-auth' {
  interface User {
    requiresOtp?: boolean;
  }
  interface Session {
    requiresOtp?: boolean;
  }
}
import CredentialsProvider from 'next-auth/providers/credentials';
import { handleError } from '@/helpers/function/handleError';

export const options: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: {
          label: 'Email',
          type: 'text',
        },
        password: {
          label: 'Password',
          type: 'password',
        },
        code: { label: 'OTP Code', type: 'text' },
        remember_device: { label: 'Remember Device', type: 'text' },
      },

      async authorize(credentials) {
        const { email, password, code, remember_device } = credentials as any;
        const cookieStore = await cookies();
        if (code) {
          try {
            const rememberDeviceBool = remember_device === 'true';

            const res = await axiosAuth.post(`/auth/login`, {
              code,
              email,
              remember_device: rememberDeviceBool,
            });
            const user = res.data;
            const setCookieHeader = res.headers['set-cookie'];
            const deviceToken = setCookieHeader?.find((cookie: string) =>
              cookie.startsWith('device_token='),
            );
            /*  const newDeviceToken = deviceToken?.split('=')[1] */
            cookieStore.set({
              name: 'device_token',
              value: String(deviceToken),
              httpOnly: true,
              path: '/',
              maxAge: 30 * 24 * 60 * 60,
            });
            if (user) {
              return user;
            } else {
              return null;
            }
          } catch (error: any) {
            const message =
              error?.response?.data?.response || 'Errore sconosciuto';
            if (typeof message === 'string') {
              throw new Error(message);
            } else {
              throw new Error(message.code.code);
            }
          }
        } else {
          try {
            const res = await axiosAuth.post(
              `/auth/login`,
              {
                email,
                password,
              },
              {
                headers: {
                  Cookie: cookieStore.get('device_token')?.value,
                },
              },
            );
            const user = res.data;
            if (res.status === 202) {
              return {
                ...user,
                requiresOtp: true,
              };
            } else if (res.status === 200) {
              return user;
            }
          } catch (error: any) {
            const message =
              error?.response?.data?.response || 'Errore sconosciuto';
            throw new Error(message);
          }
        }
      },
    }),
  ],
  /*  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.requiresOtp = user.requiresOtp || false; // 👈 passaggio nel token
      }
      return token;
    },
    async session({ session, token }) {
      if (token.requiresOtp) {
        session.requiresOtp = !!token.requiresOtp; // 👈 ora disponibile nella sessione
      }
      return session;
    },
  }, */
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (trigger === 'update') {
        return { ...token, ...session.user };
      }
      return { ...token, ...user };
    },
    async session({ session, token, user }) {
      session.user = token;

      return session;
    },
  },
  session: {
    strategy: 'jwt', // Utilizza i token JWT per la sessione (anziché memorizzarla nel database)
  },

  // Definizione delle pagine personalizzate per NextAuth
  pages: {
    signIn: '/login', // Specifica la pagina di login personalizzata
  },

  // Attiva la modalità debug in ambienti di sviluppo o preview su Vercel
  debug:
    process.env.VERCEL_ENV === 'development' ||
    process.env.VERCEL_ENV === 'preview',
};
