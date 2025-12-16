import React from "react";

interface ParagraphProps {
  text: string;
}

function Paragraph(props: ParagraphProps) {
  const { text } = props;
  return (
    <p className="text-[16px] font-light leading-[20px] text-white">{text}</p>
  );
}

export default Paragraph;
