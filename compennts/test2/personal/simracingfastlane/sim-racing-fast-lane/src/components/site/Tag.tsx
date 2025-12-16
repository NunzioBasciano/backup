import React from "react";

interface TagProps {
  textContent: string;
  textColor: string;
}

function Tag(props: TagProps) {
  const { textContent, textColor } = props;
  return (
    <span
      className={`${
        textColor ? `text-${textColor}` : "text-nunzio-white"
      } text-[10px] leading-[13px] font-bold lg:text-[14px] lg:leading-[18px] px-[4px] py-[3px] bg-nunzio-orange rounded-[2px]`}
    >
      {textContent}
    </span>
  );
}

export default Tag;
