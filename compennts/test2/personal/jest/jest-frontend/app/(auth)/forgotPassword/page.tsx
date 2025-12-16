"use client";
import { ForgotPasswordForm } from "@/components";
import { LABELS } from "@/constants";
import Logo from "@/public/svg/logo.svg";

export default function ForgotPasswordPage() {
  // Import dinamico della libreria html-react-parser (necessario per gestire HTML nei testi)

  const parse = require("html-react-parser");
  return (
    // Contenitore principale con sfondo blu
    <div className="bg-blue-700">
      {/* Contenitore con altezza schermo e immagine di sfondo */}
      <div className="h-screen flex md:bg-[url('/images/login-bg.png')] bg-no-repeat bg-[length:auto_100%] bg-[50vw_center] xl:bg-right">
        {/* Sezione contenente il form, centrata orizzontalmente */}
        <div className="w-full md:w-[40%] h-full flex justify-center items-center mx-8">
          {/* Box con i contenuti testuali e il form */}
          <div className="w-full max-w-xs">
            {/* Logo con dimensioni definite */}
            <Logo className="mb-5 w-[60px]" />

            {/* Titolo della pagina "Forgot Password" */}
            <h1 className="text-white text-3xl font-semibold mb-2.5">
              {parse(LABELS.jest_login)} {/* Testo interpretato come HTML */}
            </h1>

            {/* Linea divisoria sottile */}
            <span className="block w-full h-[1px] bg-grey-dark mb-2.5"></span>

            {/* Testo descrittivo con parsing HTML */}
            <p className="text-xs text-white forgot_password_text mb-9">
              {parse(LABELS.forgot_password_text)}
            </p>

            {/* Form per il recupero della password */}
            <ForgotPasswordForm />
          </div>
        </div>
      </div>
    </div>
  );
}
