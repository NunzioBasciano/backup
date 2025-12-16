import Link from "next/link";
import React from "react";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  type: "button" | "link";
  href?: string;
  style: "robin-egg-clue" | "white" | "cocoa-brown";
}

const createButtonStyle = (color: string, outColor: string) => {
  if (color === "white") {
    return `bg-${color} border-${color} text-${outColor} hover:text-${color} hover:opacity-[0.7]`;
  }
  if (color === "cocoa-brown") {
    return `bg-${color} border-${color} text-whiote hover:bg-white hover:text-${color}`;
  }
  return `bg-${color} border-${color} text-${outColor} hover:text-${color}`;
};

function Button(props: ButtonProps) {
  const { text, onClick, type, href, style } = props;
  const baseClass =
    "w-full flex justify-center items-center px-4 py-2 rounded-md font-bold text-[16px] border-[1px] leading-[20px] mt-[24px] ";

  return (
    <>
      {type === "link" && href && (
        <Link
          onClick={onClick}
          className={`  ${baseClass} ${createButtonStyle(
            style,
            "robin-egg-clue"
          )} `}
          href={href}
        >
          {text}
        </Link>
      )}
    </>
  );
}

export default Button;
