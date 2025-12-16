import React from "react";

interface ParagraphMapperProps {
  text: string;
}

function ParagraphMapper(props: ParagraphMapperProps) {
  const { text } = props;

  const format = text.replace(/<\/?p>/g, "");
  const splitted = format.split(/<strong>(.*?)<\/strong>/g);
  const paragraphClassName =
    "text-[16px] not-italic font-light leading-[20px] lg:text-[18px] lg:leading-[23px]";

  return (
    <>
      <p className={paragraphClassName}>
        {splitted.map((part, i) =>
          i % 2 === 1 ? (
            <strong key={i}>{part}</strong>
          ) : (
            <span className={paragraphClassName} key={i}>
              {part}
            </span>
          )
        )}
      </p>
    </>
  );
}

export default ParagraphMapper;
