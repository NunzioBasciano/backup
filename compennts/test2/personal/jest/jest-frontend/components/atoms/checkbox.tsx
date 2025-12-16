import Check from "@/public/svg/check.svg";
import { TailwindProps } from "@/types";
import * as CheckboxR from "@radix-ui/react-checkbox";

export interface CheckboxProps extends TailwindProps {
  id: string;
  label?: string;
  checked: boolean;
  text?: string;
  onCheckedChange: (value: boolean) => void;
  disabled?: boolean
}

export const Checkbox = ({
  className,
  id,
  label,
  checked,
  text,
  onCheckedChange,
  disabled
}: CheckboxProps) => {
  return (
    <div
      className={
        `h-fit flex items-center text-xs ${
          text ? "text-" + text : "text-grey-dark"
        } ` + className
      }
    >
      <CheckboxR.Root
        className="flex h-[18px] w-[18px] min-h-[18px] min-w-[18px] appearance-none items-center justify-center rounded bg-white border-[1px] border-grey-blue data-[state=checked]:bg-red data-[state=checked]:border-red"
        checked={checked}
        onClick={(e) => e.stopPropagation()}
        onCheckedChange={onCheckedChange}
        id={id}
        disabled={disabled}
      >
        <CheckboxR.Indicator>
          <Check className="fill-white w-[14px] h-[14px] min-w-[14px] min-h-[14px]" />
        </CheckboxR.Indicator>
      </CheckboxR.Root>
      <label
        className={`ml-2 font-medium first-letter:uppercase ${!disabled ? 'hover:cursor-pointer' : ''}`}
        htmlFor={id}
      >
        {label}
      </label>
    </div>
  );
};
