import React from "react";
import Heading from "./Heading";
import Paragraph from "./Paragraph";
import Button from "./Button";
import Image from "next/image";

interface ArticlePrevProps {
  title: string;
  desc: string;
  imgSrc: string;
}

function ArticlePrev(props: ArticlePrevProps) {
  const { title, desc, imgSrc } = props;
  return (
    <article className=" rounded-xl  shadow-[0_3px_5px_rgba(0,0,0,0.24)] bg-green border-[1px] border-robin-egg-clue">
      <Image
        src={imgSrc}
        alt={imgSrc}
        width={1000} // Valore d'esempio, puoi usare il valore reale dell'immagine
        height={1000} // Valore d'esempio, puoi usare il valore reale dell'immagine
        className="w-full h-auto object-contain rounded-t-xl "
      />

      <div className="p-[16px]">
        <Heading text={title} type="h4" />
        <Paragraph text={desc} />
        <div className="flex items-center justify-between gap-[8px]">
          <Button style="cocoa-brown" text="Recensione" type="link" href="#" />
          <Button style="white" text="Amazon" type="link" href="#" />
        </div>
      </div>
    </article>
  );
}

export default ArticlePrev;
