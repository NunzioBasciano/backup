import { HeadingProps } from '@/types/logged/heading';
import React from 'react';

function Heading(props: HeadingProps) {
  const { type, title, letterSpacing, lineHeigth, label } = props;
  return (
    <>
      {type === 'h1' && (
        <h1 className="font-grotesk font-medium text-[24px] leading-[100%] tracking-[-0.5px] text-gray_100">
          {title}
        </h1>
      )}
      {type === 'h2' && !label && (
        <h2
          className={`whitespace-nowrap font-grotesk font-medium text-[20px] ${letterSpacing ? letterSpacing : 'tracking-[-0.5px]'} ${lineHeigth ? lineHeigth : 'leading-[24px]'} text-gray_100`}
        >
          {title}
        </h2>
      )}
      {type === 'h2' && label && (
        <div className="flex items-center gap-[6px]">
          <div className="w-[32px] h-[28px] bg-lavender_10 py-[2px] px-[10px] border-[1px] border-lavender_base rounded-[4px] font-grotesk font-medium text-[20px] leading-[24px] tracking-[-0.5px] text-indigo_base flex items-center justify-center">
            {label}
          </div>
          <h2
            className={`whitespace-nowrap font-grotesk font-medium text-[20px] ${letterSpacing ? letterSpacing : 'tracking-[-1px]'} ${lineHeigth ? lineHeigth : 'leading-[24px]'} text-gray_100`}
          >
            {title}
          </h2>
        </div>
      )}
    </>
  );
}

export default Heading;
