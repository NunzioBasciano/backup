// Importa il modulo per effettuare richieste HTTP con autenticazione
import axiosAuth from "@/lib/axiosAuth";

// Importa i tipi di NextAuth per definire le opzioni di autenticazione
import type { NextAuthOptions } from "next-auth";

// Importa il modulo NextAuth per gestire l'autenticazione
import NextAuth from "next-auth";

// Importa il provider per l'autenticazione con credenziali (email e password)
import CredentialsProvider from "next-auth/providers/credentials";

// Definizione delle opzioni di autenticazione
const authOptions: NextAuthOptions = {
  // Segreto utilizzato da NextAuth per firmare i token di sessione
  secret: process.env.NEXTAUTH_SECRET,

  // Definizione dei provider di autenticazione disponibili
  providers: [
    CredentialsProvider({
      name: "Credentials", // Nome del provider visibile nell'interfaccia
      credentials: {
        email: {
          label: "Email", // Etichetta per il campo email
          type: "text", // Tipo di input
        },
        password: {
          label: "Password", // Etichetta per il campo password
          type: "password", // Tipo di input
        },
      },
      // Funzione che gestisce l'autenticazione dell'utente
      async authorize(credentials, req) {
        // Estrae email e password dalle credenziali fornite dall'utente
        const { email, password } = credentials as any;

        // Effettua una richiesta POST al backend per verificare le credenziali
        const res = await axiosAuth.post(
          `${process.env.API_BASE_URL}/auth/login`,
          {
            email,
            password,
          }
        );

        // Ottiene i dati dell'utente dalla risposta
        const user = res.data;

        // Se l'autenticazione ha avuto successo, restituisce l'oggetto utente
        if (user) {
          return user;
        } else {
          return null; // Altrimenti, restituisce null per indicare un errore di autenticazione
        }
      },
    }),
  ],

  // Callback per personalizzare il comportamento di NextAuth
  // agganciare i dati dell'utente
  callbacks: {
    // Callback per gestire il token JWT
    async jwt({ token, user, trigger, session }) {
      // Se il trigger è "update", aggiorna il token con i dati della sessione
      if (trigger === "update") {
        return { ...token, ...session.user };
      }
      // Altrimenti, unisce il token esistente con i dati dell'utente
      return { ...token, ...user };
    },

    // Callback per gestire la sessione utente
    async session({ session, token, user }) {
      session.user = token; // Assegna il token alla sessione utente
      return session; // Restituisce la sessione aggiornata
    },
  },

  // Configurazione della gestione della sessione
  session: {
    strategy: "jwt", // Utilizza i token JWT per la sessione (anziché memorizzarla nel database)
  },

  // Definizione delle pagine personalizzate per NextAuth
  pages: {
    signIn: "/login", // Specifica la pagina di login personalizzata
  },

  // Attiva la modalità debug in ambienti di sviluppo o preview su Vercel
  debug:
    process.env.VERCEL_ENV === "development" ||
    process.env.VERCEL_ENV === "preview",
};

// Crea l'handler di autenticazione utilizzando NextAuth con le opzioni definite
const handler = NextAuth(authOptions);

// Esporta l'handler per gestire le richieste HTTP GET e POST alle API di autenticazione
export { handler as GET, handler as POST };
