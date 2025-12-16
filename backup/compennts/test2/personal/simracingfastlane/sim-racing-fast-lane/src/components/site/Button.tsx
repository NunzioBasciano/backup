import React from "react";

interface ButtonProps {
  textContent?: string;
  children?: React.ReactNode;
  type: "primary" | "secondary" | "alert" | "outline" | "ghost" | "loading";
}

function Button(props: ButtonProps) {
  const { textContent, type, children } = props;
  const style =
    "text-[16px] font-bold leading-[20px] px-[32px] py-[3px] hover:cursor-pointer transition-all duration-200 border-[1px] rounded-[px]";

  const background =
    (type === "primary" &&
      "bg-nunzio-orange border-nunzio-orange hover:opacity-[0.75]") ||
    (type === "secondary" &&
      "bg-nunzio-blue border-nunzio-blue hover:border-nunzio-orange hover:opacity-[0.75]") ||
    (type === "alert" && "bg-red-500  border-red-500 hover:opacity-[0.75]") ||
    (type === "outline" &&
      "bg-transparent border-nunzio-orange hover:bg-nunzio-orange hover:text-nunzio-black") ||
    (type === "ghost" &&
      "bg-transparent border-transparent hover:border-[1px] hover:border-nunzio-orange");

  const textColor =
    (type === "primary" && "text-nunzio-black") ||
    (type === "secondary" && "text-nunzio-orange") ||
    (type === "alert" && "text-nunzio-black") ||
    (type === "outline" && "text-nunzio-orange") ||
    (type === "ghost" && "text-nunzio-orange");

  return (
    <>
      {
        <button
          className={`${style} ${background} ${textColor} flex gap-[8px]`}
        >
          {textContent}
          {children}
        </button>
      }
    </>
  );
}

export default Button;
