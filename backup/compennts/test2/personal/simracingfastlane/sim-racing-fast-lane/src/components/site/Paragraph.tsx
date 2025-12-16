import React from "react";
import parse from "html-react-parser";

interface ParagraphProps {
  textContent: string;
  textColor?: string;
  type: "small" | "normal" | "big";
}

function Paragraph(props: ParagraphProps) {
  const { textContent, textColor, type } = props;

  // Rimuovo i <p>
  const format = textContent.replace(/<\/?p>/g, "");

  const typography =
    type === "small"
      ? "text-[12px] leading-[15px] lg:text-[14px] lg:leading-[18px] font-normal not-italic"
      : type === "normal"
      ? "text-[16px] leading-[20px] lg:text-[18px] lg:leading-[23px] font-normal not-italic"
      : type === "big"
      ? "text-[20px] leading-[26px] lg:text-[24px] lg:leading-[31px] font-normal not-italic"
      : "";

  return (
    <p className={`${textColor && `text-${textColor}`} ${typography}`}>
      {parse(format)}
    </p>
  );
}

export default Paragraph;
