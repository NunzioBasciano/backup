import { TailwindProps, WithChildren } from "@/types";
import * as Select from "@radix-ui/react-select";
import React, { Ref } from "react";

type SelectItemProps = {
  value: string;
  currentId?: number;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
} & WithChildren &
  TailwindProps;

export const SelectItem = React.forwardRef(function SelectItem(
  { children, className, value, currentId, onClick, ...props }: SelectItemProps,
  forwardedRef: Ref<HTMLDivElement>
) {
  return (
    <Select.Item
      value={value}
      onClick={onClick}
      className={
        `text-xs font-medium cursor-pointer rounded flex items-center relative p-2 mb-1.5 last:mb-0 select-none data-[disabled]:cursor-default data-[disabled]:pointer-events-none outline-none hover:bg-grey-blue  data-[state=checked]:bg-grey-light ${
          currentId === parseInt(value) ? "bg-grey-light" : ""
        } ` + className
      }
      {...props}
      ref={forwardedRef}
    >
      <Select.ItemText asChild>
        <span className="truncate">{children}</span>
      </Select.ItemText>
    </Select.Item>
  );
});
