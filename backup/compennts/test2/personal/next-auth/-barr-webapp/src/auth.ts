import NextAuth, { NextAuthOptions } from "next-auth";
import Credentials from 'next-auth/providers/credentials';
import { ClassicCredential } from "./auth/credential";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials(ClassicCredential),
  ],
  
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

export default NextAuth(authOptions);
