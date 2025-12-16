import React from "react";
interface LabelProps {
  textContent: string;
  textColor?: string;
  type: "label" | "note";
}

function Lable(props: LabelProps) {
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

export default Lable;
