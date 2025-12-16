"use client";
import { Button } from "antd";
import React from "react";

interface CustomButtonProps {
  background: string;
  textColor: string;
  border?: string;
  onCLick?: () => void;
  textButton: string;
  htmlType?: "button" | "submit" | "reset" | undefined;
  loading?: boolean;
  isBlock?: boolean;
  disabled?: string | boolean;
  link?: string;
}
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
      style={{
        backgroundColor: background,
        color: textColor,
        borderColor: border,
        paddingBlock: "1px",
      }}
      className={`!rounded-[0px] !py-[4px] font-inter font-normal !text-[12px] tracking-0 !leading-[12px]  `}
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
