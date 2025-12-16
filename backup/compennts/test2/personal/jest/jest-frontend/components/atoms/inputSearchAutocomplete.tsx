import { Input } from "@/components";
import { LABELS } from "@/constants";
import Cancel from "@/public/svg/cancel.svg";
import { TailwindProps } from "@/types";
import * as Popover from "@radix-ui/react-popover";
import { LegacyRef, forwardRef, useEffect, useRef, useState } from "react";
import { Control } from "react-hook-form";
import { useDebounce, useEffectOnce, useUpdateEffect } from "usehooks-ts";

export interface InputSearchAutocompleteProps extends TailwindProps {
  formSubmit?: boolean;
  control: Control<any>;
  rules?: any;
  name?: string;
  index: string;
  items?: {
    id: number;
    value: string;
    label?: string;
  }[];
  update_items: (value?: string) => void;
  current_value?: string;
  id?: number;
  set_id?: (value?: number) => void;
  isNegative?: boolean;
  placeholder?: boolean;
  disabled?: boolean;
  required?: boolean;
}

export const InputSearchAutocomplete = forwardRef(
  function InputSearchAutocomplete(
    {
      className,
      formSubmit,
      control,
      rules,
      name,
      index,
      items,
      update_items,
      current_value,
      id,
      set_id,
      isNegative,
      placeholder,
      disabled,
      required,
    }: InputSearchAutocompleteProps,
    ref: LegacyRef<HTMLInputElement>
  ) {
    const trigger = useRef<any>(null);

    const [value, setValue] = useState<string | undefined>(current_value);
    const debouncedValue = useDebounce<string | undefined>(value, 500);
    const [open, setOpen] = useState(false);

    useEffectOnce(() => {
      const handleOutSideClick = (event: any) => {
        if (!trigger.current?.contains(event.target)) {
          setOpen(false);
        }
      };
      window.addEventListener("click", handleOutSideClick);

      return () => {
        window.removeEventListener("click", handleOutSideClick);
      };
    });

    useEffect(() => {
      update_items(value);
    }, [debouncedValue]);

    useEffect(() => {
      setValue(current_value);
    }, [current_value]);

    useUpdateEffect(() => {
      if (id === undefined && !open) {
        setValue("");
      }
    }, [open, id]);

    return (
      <>
        <Popover.Root
          open={open}
          onOpenChange={() =>
            document
              .getElementById(`input-search-autocomplete-${index}`)
              ?.focus()
          }
        >
          <Popover.Trigger asChild>
            <div className="relative" ref={trigger}>
              <Input
                id={`input-search-autocomplete-${index}`}
                className={`w-full font-xs pr-8 ${
                  isNegative ? "bg-grey-blue" : "bg-white"
                }`}
                formSubmit={formSubmit}
                control={control}
                rules={{ required: required }}
                name={name}
                type="text"
                value={value}
                onChangeValue={(value) => {
                  setValue(value);
                  set_id ? set_id(undefined) : null;
                }}
                onFocus={() => setOpen(true)}
                placeholder={
                  placeholder ?? LABELS.INPUTS.input_search_placeholder
                }
                autoComplete="off"
                required={required}
                disabled={disabled}
              />
              <button
                className="absolute right-2.5 top-1/2 translate-y-[-50%]"
                disabled={disabled}
                onClick={(e) => {
                  e.preventDefault();
                  set_id ? set_id(undefined) : null;
                  setValue("");
                }}
              >
                <Cancel className="fill-grey-dark w-4 h-4 min-w-[16px] min-h-[16px]" />
              </button>
            </div>
          </Popover.Trigger>

          <Popover.Portal>
            <Popover.Content
              className="z-20 bg-white rounded border-[1px] border-grey-blue shadow-tooltip p-2.5 max-h-44 w-[--radix-popover-trigger-width] overflow-auto"
              onOpenAutoFocus={(event) => event?.preventDefault}
              sideOffset={2}
            >
              {items && items.length > 0 ? (
                items?.map((item, key) => (
                  <div
                    key={key}
                    onClick={() => {
                      set_id ? set_id(item.id) : null;
                      setValue(item.value);
                    }}
                    className={
                      `text-xs font-medium cursor-pointer rounded flex items-center relative p-2 mb-1.5 last:mb-0 select-none hover:bg-grey-blue truncate ` +
                      className
                    }
                  >
                    <span className="truncate">{item.label ?? item.value}</span>
                  </div>
                ))
              ) : (
                <div
                  className={
                    `text-xs font-medium cursor-pointer rounded flex items-center relative p-2 mb-1.5 last:mb-0 select-none truncate ` +
                    className
                  }
                >
                  <span className="truncate">
                    {LABELS.INPUTS.input_search_no_result}
                  </span>
                </div>
              )}
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </>
    );
  }
);
