"use client"; // Indica che il componente viene eseguito lato client

// Import delle dipendenze necessarie
import { SetPasswordForm } from "@/components"; // Importa il modulo che contiene il form per impostare la password
import { LABELS } from "@/constants"; // Importa le costanti contenenti le etichette testuali
import Logo from "@/public/svg/logo.svg"; // Importa il logo come componente React
import { useSearchParams } from "next/navigation"; // Hook di Next.js per ottenere i parametri della query URL

export default function SetPasswordPage() {
  // Import dinamico della libreria html-react-parser (necessaria per interpretare HTML nei testi)
  const parse = require("html-react-parser");

  // Recupera i parametri della query dalla URL
  const searchParams = useSearchParams();
  const name = searchParams?.get("name"); // Ottiene il valore del parametro "name"

  return (
    // Contenitore principale con sfondo blu
    <div className="bg-blue">
      {/* Contenitore a piena altezza con immagine di sfondo sulla destra nei dispositivi più grandi */}
      <div className="h-screen flex md:bg-[url('/images/login-bg.png')] bg-no-repeat bg-[length:auto_100%] bg-[50vw_center] xl:bg-right">
        {/* Sezione contenente il form per impostare la password, centrata orizzontalmente */}
        <div className="w-full md:w-[40%] h-full flex justify-center items-center mx-8">
          {/* Box contenente il logo, il titolo e il form */}
          <div className="w-full max-w-xs">
            {/* Logo con dimensioni definite */}
            <Logo className="mb-5 w-[60px]" />

            {/* Titolo della pagina con messaggio di benvenuto personalizzato */}
            <h1 className="text-white text-3xl font-semibold mb-2.5 capitalize">
              {LABELS.benvenut} <br /> {name}{" "}
              {/* Nome dell'utente recuperato dalla URL */}
            </h1>

            {/* Linea divisoria sottile */}
            <span className="block w-full h-[1px] bg-grey-dark mb-12"></span>

            {/* Form per impostare la password */}
            <SetPasswordForm />
          </div>
        </div>
      </div>
    </div>
  );
}
