import { TailwindProps } from "@/types";
import { LegacyRef, forwardRef, useEffect, useState } from "react";
import DatePicker from "react-date-picker";
import CalendarMonth from "@/public/svg/calendar_month.svg";
import Cancel from "@/public/svg/cancel.svg";

import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import "@/style/date-picker.css";
import { toAPIDate } from "@/helpers";
import { Control, useController } from "react-hook-form";
import { useUpdateEffect } from "usehooks-ts";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

export interface InputDateProps extends TailwindProps {
  formSubmit?: boolean;
  control: Control<any>;
  rules?: any;
  name?: string;
  currentDate?: string;
  setCurrentDate: (value: string | undefined) => void;
  required?: boolean;
  disabled?: boolean;
}

export const InputDate = forwardRef(function InputDate(
  {
    formSubmit,
    control,
    rules,
    name,
    className,
    currentDate,
    setCurrentDate,
    required,
    disabled,
  }: InputDateProps,
  ref: LegacyRef<HTMLInputElement>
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

  useEffect(() => {
    field.onBlur();
  }, [currentDate]);

  useUpdateEffect(() => {
    field.onBlur();
  }, [formSubmit]);

  return (
    <div className="relative h-fit">
      {error ? (
        <div className="absolute z-10 pointer-events-none border-[1px] rounded border-red w-full h-full" />
      ) : null}
      <DatePicker
        value={currentDate}
        onChange={(date) => {
          setCurrentDate(date ? toAPIDate(date) : undefined);
        }}
        data-error={error ? true : false}
        className={`text-sm border-0 min-w-[154px] w-full ` + className}
        format="dd/MM/yyyy"
        calendarIcon={
          <CalendarMonth
            className={`w-4 h-4 min-w-[16px] min-h-[16px] fill-black`}
          />
        }
        clearIcon={
          <Cancel
            className={`fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px]`}
          />
        }
        onBlur={() => field.onBlur()}
        required={required}
        disabled={disabled}
      />
    </div>
  );
});
