import React from "react";
import Add from "@/public/svg/add.svg";

export interface AddButtonProps
  extends React.DetailedHTMLProps<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      HTMLButtonElement
    >,
    React.AriaAttributes {
  isLoading?: boolean;
}

export const AddButton: React.FC<AddButtonProps> = (props) => {
  const { children, className, isLoading, disabled, ...rest } = props;

  return (
    <button {...rest} className={className ?? ""}>
      <Add className="w-10 h-10 min-w-[40px] min-h-[40px]" />
    </button>
  );
};
