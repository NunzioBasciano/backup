import React, { LegacyRef, forwardRef } from "react";

export interface IconButtonProps
  extends React.DetailedHTMLProps<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      HTMLButtonElement
    >,
    React.AriaAttributes {
  label?: string;
  isLoading?: boolean;
}

export const IconButton = forwardRef(function IconButton(
  { children, className, label, isLoading, ...rest }: IconButtonProps,
  ref: LegacyRef<HTMLButtonElement>
) {
  return (
    <button ref={ref} {...rest} className={"flex items-center " + className}>
      {children}
      <span className="ml-1 text-2xs font-medium first-letter:uppercase ">
        {label}
      </span>
    </button>
  );
});
