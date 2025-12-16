import { ReactNode } from "react";
import Label from "./Label";
import InputComponent from "./InputComponent";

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
}

function FormInputBox(props: FormInputBoxProps) {
  const { onChange, title, name, placeHolder, children, width, dataValue } =
    props;
  return (
    <div className={`${width ? width : "w-1/2"}`}>
      <Label text={title} />
      {name && placeHolder && onChange && (
        <InputComponent
          id={name}
          name={name}
          placeHolder={placeHolder}
          onChange={onChange}
          inputValue={dataValue}
        />
      )}
      {children}
    </div>
  );
}

export default FormInputBox;
