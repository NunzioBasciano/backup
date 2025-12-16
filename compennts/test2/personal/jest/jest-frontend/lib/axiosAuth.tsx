import axios from "axios";
import { getSession, signOut } from "next-auth/react";

// Funzione che crea una configurazione personalizzata per axios con supporto per l'autenticazione
const axiosAuth = () => {
  // Configurazione di default per axios
  const defaultOptions = {
    withCredentials: true, // Abilita l'invio dei cookie con le richieste
    crossDomains: true, // Abilita le richieste tra domini (CORS)
    baseURL: process.env.API_BASE_URL, // URL base dell'API definito nelle variabili d'ambiente
    headers: {
      "Content-Type": "application/json", // Imposta il tipo di contenuto a JSON
    },
  };

  // Crea un'istanza di axios con le opzioni predefinite
  let instance = axios.create(defaultOptions);

  // Aggiungi un interceptor per la richiesta
  instance.interceptors.request.use(async (config) => {
    // Recupera la sessione dell'utente tramite NextAuth
    const session = await getSession();

    // Se esiste una sessione, aggiungi il token di autenticazione nell'header Authorization
    config.headers.Authorization = `Bearer ${session?.user.auth_token}`;

    // Restituisci la configurazione aggiornata
    return config;
  });

  // Aggiungi un interceptor per la risposta
  instance.interceptors.response.use(
    async (response) => {
      // Se la risposta è corretta, restituiscila
      return response;
    },
    async (error) => {
      // Se la risposta è un errore 401 (non autorizzato), esegui il logout dell'utente
      if (error?.response?.status === 401) signOut();

      // Restituisci l'errore per il trattamento successivo
      return Promise.reject(error);
    }
  );

  // Restituisci l'istanza di axios configurata
  return instance;
};

// Esporta l'istanza di axios autenticata
export default axiosAuth();
