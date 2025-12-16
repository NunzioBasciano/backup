import React from "react";

interface HeadingProps {
  text: string;
}

function Heading(props: HeadingProps) {
  const { text } = props;
  return (
    <h1 className="text-[28px] not-italic font-bold leading-[31px] text-brand-gray mb-[20px] lg:text-[32px lg:font-black lg:leading-[36px]">
      {text}
    </h1>
  );
}

export default Heading;
