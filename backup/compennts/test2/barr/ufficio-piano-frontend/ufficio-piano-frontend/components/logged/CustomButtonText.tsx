import { CustomButtonTextProps } from '@/types/customButtonTextProps';
import { Button } from 'antd';
import React from 'react';

function CustomButtonText(props: CustomButtonTextProps) {
  const { onCLick, textButton, children, childrenRight } = props;
  return (
    <Button
      type="link"
      className="px-[0px] font-inter font-normal text-[14px] tracking-[-0.5px] !leading-[18px] !text-indigo_base "
      onClick={onCLick}
    >
      <div className={`flex gap-[4px] ${childrenRight && 'flex-row-reverse'}`}>
        <div className="w-[18px] h-[18px] flex items-center justify-center">
          {children}
        </div>
        {textButton}
      </div>
    </Button>
  );
}

export default CustomButtonText;
