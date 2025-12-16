import { ErrorMessageBoxProps } from '@/types/erroMessageBoxProps';
import React from 'react';

function ErrorMessageBox(props: ErrorMessageBoxProps) {
  const { text } = props;
  return (
    <span className="font-inter font-normal text-red400 text-[12px] leading-[100%] tracking-[0]">
      {text}
    </span>
  );
}

export default ErrorMessageBox;
