import React, { ChangeEvent, LegacyRef, forwardRef, useEffect } from "react";
import { Control, useController } from "react-hook-form";
import { useUpdateEffect } from "usehooks-ts";

export interface TextAreaProps extends React.HTMLProps<HTMLTextAreaElement> {
  onChangeValue: (value?: string) => void;
  name?: string;
  control: Control<any>;
  rules?: any;
  formSubmit?: boolean;
}

export const TextArea = forwardRef(function TextArea(
  {
    className,
    onChangeValue,
    name,
    control,
    rules,
    formSubmit,
    ...rest
  }: TextAreaProps,
  ref: LegacyRef<HTMLTextAreaElement>
) {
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
    field.onChange(rest.value);
  }, [rest.value]);

  useUpdateEffect(() => {
    field.onBlur();
  }, [rest.value]);

  return (
    <textarea
      {...rest}
      ref={ref}
      onChange={(e) => {
        onChangeValue(e.target.value.length > 0 ? e.target.value : undefined);
        field.onChange(e);
      }}
      onBlur={() => field.onBlur()}
      className={
        `border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm min-h-[140px] ${
          error ? "border-red" : ""
        } ` + className ?? ""
      }
    />
  );
});
