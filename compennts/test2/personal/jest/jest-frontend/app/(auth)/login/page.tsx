"use client"; // Indica che questo componente viene eseguito lato client

// Import delle dipendenze necessarie
import { LoginForm } from "@/components"; // Importa il modulo che contiene il form di login
import { LABELS } from "@/constants"; // Importa costanti con etichette testuali (es. per le traduzioni)
import Logo from "@/public/svg/logo.svg"; // Importazione del logo come componente React

export default function LoginPage() {
  // Import dinamico della libreria html-react-parser (necessario per gestire HTML nei testi)
  const parse = require("html-react-parser");

  return (
    // Contenitore principale con sfondo blu scuro
    <div className="bg-blue-600">
      {/* Contenitore a piena altezza con immagine di sfondo sulla destra nei dispositivi più grandi */}
      <div className="h-screen flex md:bg-[url('/images/login-bg.png')] bg-no-repeat bg-[length:auto_100%] bg-[50vw_center] xl:bg-right">
        {/* Sezione contenente il form di login, centrata orizzontalmente */}
        <div className="w-full md:w-[40%] h-full flex justify-center items-center mx-8">
          {/* Box contenente il logo, il titolo e il form di login */}
          <div className="w-full max-w-xs">
            {/* Logo con dimensioni definite */}
            <Logo className="mb-5 w-[60px]" />

            {/* Titolo della pagina "Login" */}
            <h1 className="text-white text-3xl font-semibold mb-2.5">
              {parse(LABELS.jest_login)} {/* Testo interpretato come HTML */}
            </h1>

            {/* Linea divisoria sottile */}
            <span className="block w-full h-[1px] bg-grey-dark mb-9"></span>

            {/* Form per l'accesso */}
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
