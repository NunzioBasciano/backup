import React, {
  ChangeEvent,
  LegacyRef,
  forwardRef,
  useEffect,
  useState,
} from "react";
import { Control, useController } from "react-hook-form";
import { useUpdateEffect } from "usehooks-ts";

export interface InputProps extends React.HTMLProps<HTMLInputElement> {
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onChangeValue?: (value?: string) => void;
  control: Control<any>;
  rules?: any;
  formSubmit?: boolean;
  value?: string | number;
}

export const Input = forwardRef(function Input(
  {
    className,
    name,
    onChange,
    onChangeValue,
    control,
    rules,
    formSubmit,
    value,
    ...rest
  }: InputProps,
  ref: LegacyRef<HTMLInputElement>
) {
  const [inputValue, setInputValue] = useState(value ?? "");
  const {
    field,
    fieldState: { error, invalid, isTouched },
    formState: { touchedFields, dirtyFields },
  } = useController({
    name: name ?? "",
    control,
    rules: rules,
  });

  useUpdateEffect(() => {
    field.onBlur();
  }, [formSubmit]);

  useEffect(() => {
    field.onChange(value);
  }, [value]);

  useUpdateEffect(() => {
    field.onBlur();
    if (rest.type === "number" && value) {
      typeof value === "string" ? (value = parseFloat(value)) : null;
      setInputValue(parseFloat(value.toFixed(2)));
    } else {
      setInputValue(value ?? "");
    }
  }, [value]);

  const checkValue = (value: string) => {
    let returnValue = value;

    if (returnValue.length > 0) {
      if (rest.maxLength) {
        returnValue = returnValue.slice(0, rest.maxLength);
      }
      return returnValue;
    }
    return undefined;
  };

  return (
    <input
      {...field}
      {...rest}
      ref={ref}
      value={inputValue}
      onKeyDown={(e) => (e.key === "Enter" ? e.preventDefault() : null)}
      onChange={(e) => {
        onChange ? onChange(e) : null;
        onChangeValue ? onChangeValue(checkValue(e.target.value)) : null;
        setInputValue(checkValue(e.target.value) ?? "");
        field.onChange(e);
      }}
      onBlur={(e) => {
        field.onBlur();
        rest.onBlur ? rest.onBlur(e) : null;
      }}
      onFocus={(e) => {
        rest.onFocus ? rest.onFocus(e) : null;
        e.target.addEventListener("wheel", () => {
          e.target.blur();
        });
      }}
      className={
        `border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm truncate placeholder:text-grey-dark placeholder:first-letter:uppercase ${
          rest.disabled ? "text-grey-dark bg-grey-light" : ""
        } ${error ? "border-red" : ""} ` + className ?? ""
      }
    />
  );
});
