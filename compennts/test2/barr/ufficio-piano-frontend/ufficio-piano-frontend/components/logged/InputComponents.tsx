'use client';
import { Input } from 'antd';
import React, { useEffect, useState } from 'react';
import EuroSymbolImage from '../../public/euro_symbol.svg';

interface InputComponentProps {
  id: string;
  name: string;
  placeHolder: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  inputValue?: string;
  isRequired?: boolean;
  type?: string;
  isEuroValue?: boolean;
}

function InputComponent(props: InputComponentProps) {
  const {
    id,
    name,
    placeHolder,
    onChange,
    inputValue,
    isRequired,
    type,
    isEuroValue,
  } = props;

  const [localValue, setLocalValue] = useState('');

  const handleSomething = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);
    handleSomething(e);
  };

  return (
    <>
      <Input
        prefix={
          isEuroValue ? (
            <EuroSymbolImage
              className={`w-[14px] h-[14px] mr-[6px] ${String(inputValue).length !== 0 ? 'fill-gray_100' : 'fill-[#bfbfbf]'} `}
            />
          ) : null
        }
        className="rounded-[0px] py-[4px] border-[1px] border-gray_10 font-inter font-normal text-[16px] !leading-[24px] tracking-[0px] text-gray_100 group"
        id={id}
        name={name}
        type={type ? type : 'text'}
        placeholder={placeHolder}
        onChange={handleChange}
        required={isRequired}
        value={inputValue}
        onKeyDown={
          isEuroValue
            ? (e) => {
                if (e.key === '.') {
                  e.preventDefault();
                }
              }
            : undefined
        }
      />
    </>
  );
}

export default InputComponent;
