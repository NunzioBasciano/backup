import React, { JSX } from "react";

interface HeadingProps {
  type: "h1" | "h2" | "h3" | "h4";
  textContent: string;
  textColor?: string;

  // homepage o pagine principali, dove serve un titolo forte ma non eccessivo.
  isHome?: boolean;

  // titoli hero molto visivi, landing page, sezioni promozionali o quando il titolo deve essere l’elemento dominante della pagina.
  isBig?: boolean;

  // contesti secondari dove serve un H1 semanticamente corretto ma con meno enfasi visiva.
  isSmall?: boolean;
}

function Heading(props: HeadingProps) {
  const { type, textContent, textColor, isHome, isBig, isSmall } = props;

  const Tag = type as keyof JSX.IntrinsicElements;

  const typography =
    type === "h1" && isHome
      ? "text-[28px] leading-[31px] font-bold not-italic lg:text-[56px] lg:leading-[63px]"
      : type === "h1" && isBig
      ? "text-[28px] leading-[31px] font-bold not-italic lg:text-[65px] lg:leading-[95.62px] font-bold not-italic"
      : type === "h1" && isSmall
      ? "text-[32px] leading-[36px] font-bold not-italic"
      : type === "h2"
      ? "text-[28px] leading-[31px] font-bold lg:text-[40px] lg:leading-[45px]"
      : type === "h3"
      ? "text-[28px] leading-[31px] font-bold lg:text-[32px] lg:leading-[36px]"
      : "text-[16px] leading-[18.25px] font-bold lg:text-[18px] lg:leading-[20.25px]";
  return (
    <Tag className={`${textColor && `text-${textColor}`} ${typography}`}>
      {textContent}
    </Tag>
  );
}

export default Heading;
