import { WindowBoxProps } from '@/types/logged/windowBox';
import React from 'react';

function WindowBox(props: WindowBoxProps) {
  const { children, footer, isEnd } = props;
  return (
    <div className="bg-[#f7f7f7] ml-[220px] p-[20px] min-h-screen flex flex-col justify-between">
      <div className=""> {children}</div>
      {footer && (
        <div className={`${isEnd ? 'flex justify-end' : ''}`}>{footer}</div>
      )}
    </div>
  );
}

export default WindowBox;
