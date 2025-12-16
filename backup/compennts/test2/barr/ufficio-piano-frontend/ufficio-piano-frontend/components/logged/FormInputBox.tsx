import React from 'react';
import Label from './users/Label';
import InputComponent from './InputComponents';
import ErrorMessageBox from '../ErrorMessageBox';
import { ReactNode } from 'react';

export interface FormInputBoxProps {
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  title: string;
  name?: string;
  placeHolder?: string;
  children?: ReactNode;
  width?: string;
  errorMessage?: string;
  errorMessage2?: string;
  dataValue?: string;
  isSelect?: ReactNode;
  inputType?: string;
  isEuro?: boolean;
}

function FormInputBox(props: FormInputBoxProps) {
  const {
    onChange,
    title,
    name,
    placeHolder,
    children,
    width,
    errorMessage,
    errorMessage2,
    dataValue,
    isSelect,
    inputType,
    isEuro,
  } = props;

  return (
    <div className={`${width ? width : 'w-1/2'} flex flex-col `}>
      <Label text={title} />
      {name && placeHolder && onChange && (
        <div className={`${isSelect && 'flex'}`}>
          <InputComponent
            id={name}
            name={name}
            placeHolder={placeHolder}
            onChange={onChange}
            inputValue={dataValue}
            type={inputType}
            isEuroValue={isEuro}
          />
          {isSelect}
        </div>
      )}
      {children}
      {errorMessage && (
        <div className="">
          {errorMessage && <ErrorMessageBox text={errorMessage} />}
        </div>
      )}
      {errorMessage2 && (
        <div className="">
          {errorMessage2 && <ErrorMessageBox text={errorMessage2} />}
        </div>
      )}
    </div>
  );
}

export default FormInputBox;
