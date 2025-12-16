import KeyboardArrowDown from "@/public/svg/keyboard_arrow_down.svg";
import { TailwindProps, WithChildren } from "@/types";
import * as SelectR from "@radix-ui/react-select";
import React, { LegacyRef, Ref, forwardRef } from "react";
import { Control, useController } from "react-hook-form";
import { useUpdateEffect } from "usehooks-ts";

export interface SelectProps
  extends TailwindProps,
    React.HTMLProps<HTMLInputElement> {
  formSubmit?: boolean;
  control: Control<any>;
  rules?: any;
  options?: {
    id: number;
    value: string;
  }[];
  currentValue?: string;
  defaultValue?: string;
  isLoading?: boolean;
  byId?: boolean;
  currentId?: number;
  onValueChange: (value: string) => void;
  onChange?: (value: any) => void;
  isNegative?: boolean;
}

export const Select = forwardRef(function Input(
  {
    name,
    formSubmit,
    control,
    rules,
    options,
    currentValue,
    defaultValue,
    label,
    placeholder,
    required,
    isLoading,
    disabled,
    byId,
    currentId,
    onValueChange,
    onChange,
    isNegative,
  }: SelectProps,
  ref: LegacyRef<HTMLSelectElement>
) {
  const {
    field,
    fieldState: { error, invalid, isTouched, isDirty },
    formState: { touchedFields, dirtyFields },
  } = useController({
    name: name ?? "",
    control,
    rules: rules,
  });

  useUpdateEffect(() => {
    field.onBlur();
  }, [formSubmit]);

  return (
    <SelectR.Root
      name={name}
      value={currentValue}
      defaultValue={defaultValue}
      onValueChange={(value) => {
        if (value.length > 0) {
          onValueChange(value);
          field.onBlur();
        }
      }}
      onOpenChange={(open) => (!open ? field.onBlur() : null)}
      required={required}
      disabled={!options || options.length <= 0 || disabled || isLoading}
    >
      <SelectR.Trigger
        className={`group w-full inline-flex items-center justify-between rounded text-sm border border-1 border-grey-blue px-2 py-1.5 text-black ${
          isNegative ? "bg-grey-blue data-[disabled]:opacity-50" : "bg-white data-[disabled]:bg-grey-light data-[disabled]:text-grey-dark"
        } hover:cursor-pointer ${
          isLoading ? "opacity-50" : ""
        } data-[disabled]:pointer-events-none  ${
          error ? "border-red" : ""
        }`}
        disabled={isLoading}
      >
        <SelectR.Value className="font-normal" asChild>
          {currentValue ? (
            <span className="truncate first-letter:uppercase">
              {currentValue}
            </span>
          ) : (
            <span className="truncate first-letter:uppercase text-grey-dark">
              {placeholder}
            </span>
          )}
        </SelectR.Value>
        <SelectR.Icon className="SelectRIcon h-4 pointer-events-none">
          <KeyboardArrowDown className="fill-black w-4 h-4 group-data-[state=open]:rotate-180" />
        </SelectR.Icon>
      </SelectR.Trigger>
      <SelectR.Portal className="z-30 overflow-auto">
        <SelectR.Content
          position="popper"
          sideOffset={2}
          className="overflow-hidden bg-white rounded shadow-tooltip p-2.5 max-h-44 w-[--radix-select-trigger-width]"
        >
          <SelectR.Viewport className={label ? "mt-7" : ""}>
            <SelectR.Group>
              {label ? (
                <SelectR.Label className="fixed top-0 left-0 w-full text-2xs font-medium text-grey-dark uppercase bg-white z-[1] p-2.5 rounded">
                  {label}
                </SelectR.Label>
              ) : null}
              {options?.map((option, key) => (
                <SelectItem
                  key={key}
                  value={byId ? option.id.toString() : option.value}
                  disabled={
                    byId
                      ? currentId === option.id
                      : option.value === currentValue
                  }
                >
                  {option.value}
                </SelectItem>
              ))}
            </SelectR.Group>
          </SelectR.Viewport>
        </SelectR.Content>
      </SelectR.Portal>
    </SelectR.Root>
  );
});

type SelectItemProps = {
  value: string;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
} & WithChildren &
  TailwindProps;

const SelectItem = React.forwardRef(function SelectItem(
  { children, value, disabled, className, onClick, ...props }: SelectItemProps,
  forwardedRef: Ref<HTMLDivElement>
) {
  return (
    <SelectR.Item
      value={value}
      onClick={onClick}
      disabled={disabled}
      className={
        `text-sm cursor-pointer rounded flex items-center relative p-2 mb-1.5 last:mb-0 select-none data-[disabled]:cursor-default data-[disabled]:pointer-events-none outline-none hover:bg-grey-blue data-[state=checked]:bg-grey-light ${
          disabled ? "bg-grey-light pointer-events-none" : ""
        } ` + className
      }
      {...props}
      ref={forwardedRef}
    >
      <SelectR.ItemText asChild>
        <span className="first-letter:uppercase truncate">{children}</span>
      </SelectR.ItemText>
    </SelectR.Item>
  );
});
