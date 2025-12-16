// Importa i provider per NextAuth e React Query, utilizzati per la gestione dell'autenticazione e delle query asincrone
import { NextAuthProvider, QueryProvider } from "@/lib";

// Importa i file di stile globali
import "@/style/global.css";

// Importa il tipo WithChildren, che rappresenta un componente React con children
import { WithChildren } from "@/types";

// Importa il tipo Metadata per la definizione dei metadati della pagina
import type { Metadata } from "next";

// Importa il font "Inter" da Google Fonts con il supporto per il subset "latin"
import { Inter } from "next/font/google";

// Configura il font Inter con le opzioni di subset e display
const inter = Inter({ subsets: ["latin"], display: "swap" });

// Definizione dei metadati della pagina
export const metadata: Metadata = {
  title:
    process.env.VERCEL_ENV === "development" ||
    process.env.VERCEL_ENV === "preview"
      ? "DEV — Jest" // Se l'ambiente è di sviluppo o preview, aggiunge il prefisso "DEV"
      : "Jest", // Altrimenti usa solo "Jest"
  description: "Jest", // Descrizione della pagina
};

// Definizione del layout principale dell'applicazione
export default function RootLayout({ children }: WithChildren) {
  return (
    <html lang="it">
      <head>
        {/* Importa i Material Symbols di Google come icone */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0"
        />
      </head>
      <body className={inter.className + " text-black"}>
        <main>
          {/* Wrappa l'app con il provider delle query (React Query) */}
          <QueryProvider>
            {/* Wrappa l'app con il provider di autenticazione (NextAuth) */}
            <NextAuthProvider>{children}</NextAuthProvider>
          </QueryProvider>
        </main>
      </body>
    </html>
  );
}
