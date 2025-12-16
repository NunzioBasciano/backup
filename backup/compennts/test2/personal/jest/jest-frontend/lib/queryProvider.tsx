"use client"; // Indica che questo componente deve essere eseguito nel client-side (browser)

// Importa i tipi e le librerie necessari
import { WithChildren } from "@/types"; // Tipo personalizzato che definisce i children del componente
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; // Importa QueryClient e QueryClientProvider da React Query
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"; // Importa gli strumenti di sviluppo di React Query
import { useState } from "react"; // Importa hook useState da React

// Componente QueryProvider che fornisce il contesto di React Query a tutti i suoi figli
export const QueryProvider = ({ children }: WithChildren) => {
  // Stato per creare un'istanza di QueryClient
  const [client] = useState(
    new QueryClient({
      // Opzioni di configurazione predefinite per React Query
      defaultOptions: {
        queries: {
          // Disabilita il refetching delle query quando la finestra perde e riacquista il focus
          refetchOnWindowFocus: false,
          // Disabilita il refetching delle query quando la connessione viene ripristinata
          refetchOnReconnect: false,
          // Disabilita il tentativo automatico di ripetere le query in caso di errore
          retry: false,
        },
      },
    })
  );

  // Rende i figli passati al componente e aggiunge il ReactQueryDevtools per il debug
  return (
    <QueryClientProvider client={client}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};
