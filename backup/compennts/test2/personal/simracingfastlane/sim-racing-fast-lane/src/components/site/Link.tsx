import React from "react";
import Link from "next/link";

interface LinkGenProps {
  href: string;
  textContent: string;
  textColor: string;
  type: "regular" | "underline";
}

function LinkGen(props: LinkGenProps) {
  const { href, textContent, textColor, type } = props;
  return (
    <Link
      className={`${
        textColor &&
        `text-${textColor} 
        ${type === "underline" && "underline font-bold"} ${
          type === "regular" && "font-normal"
        }`
      } text-[14px] leading-[18px] hover:underline hover:scale-110 transition-all duration-200`}
      href={href}
    >
      {textContent}
    </Link>
  );
}

export default LinkGen;
