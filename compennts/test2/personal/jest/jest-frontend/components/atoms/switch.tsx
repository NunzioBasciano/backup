import { TailwindProps } from "@/types";
import * as SwitchR from "@radix-ui/react-switch";

export interface SwitchProps extends TailwindProps {
  defaultChecked?: boolean;
  onCheckedChange?: (value: any) => void;
  id?: string;
}

export const Switch = ({
  className,
  defaultChecked,
  onCheckedChange,
  id,
}: SwitchProps) => {
  return (
    <SwitchR.Root
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      className={
        "w-[42px] h-[25px] border-[1px] bg-white border-grey-blue rounded-full relative outline-none cursor-default" +
        className
      }
      id={id}
    >
      <SwitchR.Thumb className="block w-[21px] h-[21px] bg-grey-blue data-[state=checked]:bg-violet rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[17px]" />
    </SwitchR.Root>
  );
};
