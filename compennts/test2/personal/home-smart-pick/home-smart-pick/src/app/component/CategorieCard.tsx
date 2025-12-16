import React from "react";
import Heading from "./Heading";
import Paragraph from "./Paragraph";
import Button from "./Button";
import Image from "next/image";

export interface Categoryprops {
  icon: string;
  label: string;
  description?: string;
}
function CategorieCard(props: Categoryprops) {
  const { icon, label, description } = props;

  return (
    <div className="p-[10px]">
      <div className="p-[24px] rounded-xl bg-robin-egg-clue shadow-[0_3px_5px_rgba(0,0,0,0.24)] flex flex-col items-start">
        <Image
          src={icon}
          alt={icon}
          width={48} // Valore d'esempio, puoi usare il valore reale dell'immagine
          height={48} // Valore d'esempio, puoi usare il valore reale dell'immagine
          className="mb-[16px]"
        />

        <div className="h-[40px]">
          <Heading text={label} type="h4" />
        </div>
        {description && <Paragraph text={description} />}
        <Button style="white" text="Esplora Categoria" type="link" href="#" />
      </div>
    </div>
  );
}

export default CategorieCard;
