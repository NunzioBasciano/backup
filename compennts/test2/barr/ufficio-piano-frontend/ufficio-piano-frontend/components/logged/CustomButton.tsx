'use client';
import React from 'react';
import { Button } from 'antd';
import { CustomButtonProps } from '@/types/customButtonProps';

function CustomButton(props: CustomButtonProps) {
  const {
    background,
    textColor,
    border,
    onCLick,
    textButton,
    htmlType,
    loading,
    isBlock,
    disabled,
  } = props;
  return (
    <Button
      type="link"
      style={{
        backgroundColor: background,
        color: textColor,
        borderColor: border,
      }}
      className={`rounded-[0px] py-[4px] font-inter font-normal text-[14px] tracking-0 !leading-[24px] border-[1px] !border-[indigo_base]`}
      onClick={onCLick}
      htmlType={htmlType}
      loading={loading}
      block={isBlock}
      disabled={!!disabled}
      /*    disabled={disabled} */
    >
      {textButton}
    </Button>
  );
}

export default CustomButton;
