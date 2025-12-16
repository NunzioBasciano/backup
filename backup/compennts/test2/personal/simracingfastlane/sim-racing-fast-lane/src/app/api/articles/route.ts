// app/api/articles/route.ts
import { NextResponse } from "next/server";

// Mock temporaneo (in futuro lo sostituiamo con DB)
const articles = [
  {
    id: 0,
    title:
      "Assetto Corsa: DrivingItalia Formula RSS4 Championship, iscrizioni aperte!",
    metadesc:
      "DrivingItalia lancia il nuovo campionato Formula RSS4 Championship con la nuova monoposto Formula 4",

    parag1:
      "Il campionato partirà il 29 Settembre dal circuito di Imola e si concluderà dopo 5 tappe il 24 Novembre sulla pista di Vallelunga. Si tratta di un torneo aperto a tutti gli appassionati, anche neofiti. Fondamentale naturalmente, come da tradizione DrivingItalia, il massimo rispetto in pista per tutti gli avversari.",
    parag2:
      "Tutti i dettagli ed il modulo di iscrizione sono disponibili nella sezione del campionato. Obbligatorio accedere anche al server Discord di DrivingItalia e seguire la chat dedicata al campionato.",

    keywords: ["Assetto Corsa", "DrivingItalia", "Formula RSS4 Championship"],
    date: "23rd Jun 2025",
    url: "exploring-the-power-of-react-js-for-interactive-web-applications",
    socialImage: "/next.svg",
    altText: "testo alternativo per immagine",
    publicId: "immagini-sfondo-1_qz7j17",
  },
  {
    id: 1,
    title:
      "Assetto Corsa: DrivingItalia Formula RSS4 Championship, iscrizioni aperte!",
    metadesc:
      "DrivingItalia lancia il nuovo campionato Formula RSS4 Championship con la nuova monoposto Formula 4",

    parag1:
      "Il campionato partirà il 29 Settembre dal circuito di Imola e si concluderà dopo 5 tappe il 24 Novembre sulla pista di Vallelunga. Si tratta di un torneo aperto a tutti gli appassionati, anche neofiti. Fondamentale naturalmente, come da tradizione DrivingItalia, il massimo rispetto in pista per tutti gli avversari.",
    parag2:
      "Tutti i dettagli ed il modulo di iscrizione sono disponibili nella sezione del campionato. Obbligatorio accedere anche al server Discord di DrivingItalia e seguire la chat dedicata al campionato.",

    keywords: ["Assetto Corsa", "DrivingItalia", "Formula RSS4 Championship"],
    date: "23rd Jun 2025",
    url: "exploring-the-power-of-react-js-for-interactive-web-applications",
    socialImage: "/next.svg",
    altText: "testo alternativo per immagine",
    publicId: "cld-sample-5",
  },
];

// GET -> lista articoli
export async function GET() {
  try {
    return NextResponse.json(articles);
  } catch (error) {
    console.log(error);
  }
}
