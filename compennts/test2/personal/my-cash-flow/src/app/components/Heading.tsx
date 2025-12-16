import React from "react";

interface HeadingProps {
  type: "h1" | "h2";
  text: string;
}

function Heading(props: HeadingProps) {
  const { type, text } = props;
  return (
    <>
      {type === "h1" && (
        <h1 className="ont-grotesk font-medium text-[24px] leading-[100%] tracking-[-1px] text-gray_100">
          {text}
        </h1>
      )}
      {type === "h2" && (
        <h2 className="font-grotesk font-medium text-[20px] leading-[100%] tracking-[-1px] text-gray_100">
          {text}
        </h2>
      )}
    </>
  );
}

export default Heading;
