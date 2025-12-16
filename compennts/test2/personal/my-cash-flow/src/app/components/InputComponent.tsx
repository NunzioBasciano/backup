import { Input } from "antd";
import React from "react";

interface InputComponentProps {
  id: string;
  name: string;
  placeHolder: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  inputValue?: string;
  isRequired?: boolean;
}

function InputComponent(props: InputComponentProps) {
  const { id, name, placeHolder, onChange, inputValue, isRequired } = props;
  return (
    <Input
      className="!rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal text-[16px] !leading-[24px] tracking-[0px]"
      id={id}
      name={name}
      type="text"
      placeholder={placeHolder}
      onChange={onChange}
      required={isRequired}
      value={inputValue}
    />
  );
}

export default InputComponent;
