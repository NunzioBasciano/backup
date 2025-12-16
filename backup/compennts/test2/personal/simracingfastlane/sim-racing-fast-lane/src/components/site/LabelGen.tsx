import React from "react";
interface labelProps {
  textContent: string;
  textColor?: string;
  type: "label" | "note";
}

function LabelGen(props: labelProps) {
  const { textContent, textColor, type } = props;
  return (
    <label
      className={`${textColor && `text-${textColor}`} ${
        type === "label" ? "font-bold" : type === "note" ? "font-normal" : ""
      }  text-[12px] leading-[15px]`}
    >
      {textContent}
    </label>
  );
}

export default LabelGen;
