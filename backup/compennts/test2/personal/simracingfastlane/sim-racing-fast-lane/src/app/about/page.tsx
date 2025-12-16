import CloudinaryImage from "@/components/Image";
import Hero from "@/components/layout/Hero";
import { Button } from "@/components/ui/button";
import { Metadata } from "next";
import React from "react";

const publicId = "immagini-sfondo-1_qz7j17";

export const metadata: Metadata = {
  title: "About",
  description: "Benvenuti nel mondo del Sim Racing",
};

function About() {
  return (
    <Hero />
    /*   <main
      className="bg-brand-navy p-[16px] rounded-[16px]"
      id="main-content"
      role="main"
    >
      <article className="text-brand-white">
        <h1>Il Nostro Blog e la Community di Sim Racing</h1>

       
        <Button>Contattaci</Button>

        <div className="text-center w-fit mx-auto">
          <CloudinaryImage
            publicId={publicId}
            alt={"Il team di SimRaceBlog al lavoro su una guida di sim racing."}
          />
        </div>

        <h2>
          La Nostra Missione: Costruire la Risorsa Definitiva per i Piloti
          Virtuali
        </h2>
        <p>
          La nostra missione è quella di costruire una **community di sim
          racing** informata e vivace. Crediamo che il sim racing non sia solo
          un gioco, ma una disciplina che richiede dedizione, conoscenza e,
          soprattutto, passione. Vogliamo essere una risorsa affidabile, sia che
          siate principianti alla ricerca del primo setup sia che siate veterani
          in cerca di un vantaggio competitivo.
        </p>

        <h2>I Nostri Valori Fondamentali</h2>
        <ul>
          <li>
            <strong>Passione:</strong> Tutto ciò che facciamo nasce dal nostro
            amore per il <strong>sim racing</strong>.
          </li>
          <li>
            <strong>Qualità:</strong> Ci impegniamo a fornire contenuti accurati
            e di alta qualità per la <strong>community del sim racing</strong>.
          </li>
          <li>
            <strong>Community:</strong> Vogliamo che questo sia un luogo dove
            ogni <strong>sim racer</strong> si senta a casa, pronto a imparare e
            condividere.
          </li>
        </ul>

        <h2>Incontra il Team di SimRaceBlog</h2>
        <section className="team-section">
          <div className="team-member">
            <h3>John Doe</h3>
            <p>Fondatore e Caporedattore</p>
            <p>
              Appassionato di motorsport da una vita e avido **pilota
              virtuale**, John ha fondato SimRaceBlog per condividere la sua
              esperienza tecnica e la sua passione per la pista virtuale con gli
              altri.{" "}
              <a href="/author/john-doe" title="Scopri di più su John Doe">
                Leggi gli articoli di John
              </a>
              .
            </p>
          </div>
        </section>
      </article>
    </main> */
  );
}

export default About;
