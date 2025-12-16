import React from "react";
import CloudinaryImage from "../Image";
import Heading from "../ui/Heading";
import ParagraphMapper from "../ui/ParagraphMapper";
import { Button } from "../ui/button";
import Link from "next/link";

const publicId = "immagini-sfondo-1_qz7j17";

function Hero() {
  return (
    <section
      className="bg-brand-navy text-white p-[16px] flex flex-col gap-[24px] rounded-[16px] lg:p-0 lg:flex-row lg:gap-0"
      id="hero-container"
    >
      <div className="hero-text-container w-1/2">
        <div className="lg:p-[4.444vw] ">
          <Heading text="  Il Nostro Blog e la Community di Sim Racing" />
          <div className="flex flex-col gap-[8px]">
            <ParagraphMapper
              text="<p>Benvenuti su SimRaceBlog, il vostro punto di riferimento per tutto ciò
                    che riguarda il <strong>sim racing</strong> e il <strong>motorsport digitale</strong>. Dalle ultime notizie sulle gare
                    virtuali ai consigli pratici per i vostri setup, siamo qui per
                    alimentare la vostra passione per le corse.
                    </p>"
            />

            <section
              aria-labelledby="cta-heading"
              className="mt-[16px] lg:mt-[22px]"
            >
              <h2 id="cta-heading" className="sr-only">
                Call to Action
              </h2>
              <Button
                asChild
                className="w-full bg-brand-accent text-brand-navy hover:cursor-pointer hover:opacity-65 md:w-fit"
              >
                <Link href="/contact">Contattaci</Link>
              </Button>
            </section>
          </div>
        </div>
      </div>

      <div className="hero-image-container  w-1/2">
        <CloudinaryImage
          className="w-full h-full object-cover"
          publicId={publicId}
          alt={"Il team di SimRaceBlog al lavoro su una guida di sim racing."}
        />
      </div>
    </section>
  );
}

export default Hero;
