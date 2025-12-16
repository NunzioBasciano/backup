import React from 'react';

interface HeadingProps {
  text: string;
}
function HeadingAuth(props: HeadingProps) {
  const { text } = props;
  return (
    <h1 className="px-[200px] text-[18px] md:text-[22px] font-grotesk font-normal text-[#050C2A] leading-[28px] tracking-[-1px] text-center mb-[30px]">
      {text}
    </h1>
  );
}

export default HeadingAuth;
