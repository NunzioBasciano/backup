import React from "react";
import Export from "@/public/svg/export.svg";

export interface ExportButtonProps
  extends React.DetailedHTMLProps<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      HTMLButtonElement
    >,
    React.AriaAttributes {
  isLoading?: boolean;
}

export const ExportButton: React.FC<ExportButtonProps> = (props) => {
  const { children, className, isLoading, disabled, ...rest } = props;

  return (
    <button {...rest} className={className ?? ""}>
      <Export className="w-10 h-10 min-w-[40px] min-h-[40px]" />
    </button>
  );
};
