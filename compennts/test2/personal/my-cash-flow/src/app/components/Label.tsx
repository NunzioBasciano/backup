import React from "react";

export interface LabelProps {
  text: string;
  marginBottom?: string;
  lineHeigth?: string;
}

function Label(props: LabelProps) {
  const { text, marginBottom, lineHeigth } = props;
  return (
    <label
      className={`font-inter font-normal text-[12px] ${
        lineHeigth ? lineHeigth : "leading-[100%]"
      } tracking-[0px] text-gray_40 ${
        marginBottom ? marginBottom : " mb-[4px]"
      }`}
    >
      {text}
    </label>
  );
}

export default Label;
