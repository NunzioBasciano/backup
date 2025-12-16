import { ParagraphProps } from "@/interfaces/notion/blocks/paragraph";
import { RichText } from "@/interfaces/notion/RichText";
import React from "react";

function Paragraph(props: ParagraphProps) {
  const { paragraph, isHome } = props;
  return (
    <div className="mb-[20px]">
      {!isHome && paragraph.rich_text.length > 0
        ? paragraph.rich_text.map((item: RichText, i: number) => {
            return (
              <span
                key={i}
                style={{
                  color: paragraph.color !== "default" ? paragraph.color : "",
                  fontWeight: item.annotations.bold ? "bold" : "",
                  fontStyle: item.annotations.italic ? "italic" : "",
                  textDecoration: item.annotations.underline ? "underline" : "",
                }}
              >
                {item.text?.content}
              </span>
            );
          })
        : null}
      {isHome && paragraph.rich_text.length > 0
        ? paragraph.rich_text.map((item: RichText, i: number) => (
            <div key={i} className="flex items-center gap-[20px] my-[20px]">
              <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray400 uppercase">
                {item.text?.content}
              </p>
              <div className="border-b-[1px] border-dashed border-gray100 flex-grow-[1]"></div>
            </div>
          ))
        : null}
    </div>
  );
}

export default Paragraph;
