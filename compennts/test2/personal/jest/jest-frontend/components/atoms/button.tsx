import React, { LegacyRef, forwardRef } from "react";

export interface ButtonProps
  extends React.DetailedHTMLProps<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      HTMLButtonElement
    >,
    React.AriaAttributes {
  isLoading?: boolean;
  variant?: "grey";
}

export const Button = forwardRef(function Button(
  { children, className, isLoading, variant, disabled, ...rest }: ButtonProps,
  ref: LegacyRef<HTMLButtonElement>
) {
  return (
    <button
      {...rest}
      ref={ref}
      style={rest.style}
      disabled={disabled}
      className={
        className +
        ` px-3 py-1.5 rounded text-sm border-[1px] ${
          disabled ? "opacity-50" : ""
        }
        ${
          variant === "grey"
            ? "bg-grey-light text-grey-dark border-grey-light " +
              (!disabled ? "hover:bg-grey-blue" : "")
            : "bg-violet text-white border-violet " +
              (!disabled ? "hover:bg-violet-blue hover:border-violet-blue" : "")
        }`
      }
    >
      <div
        data-loading={isLoading}
        className="group flex relative items-center justify-center truncate"
      >
        <div className="flex items-center group-data-[loading=true]:invisible z-0 first-letter:uppercase truncate [&>*]:first-letter:uppercase">
          {children}
        </div>
        {isLoading ? (
          <div className="absolute left-1/2 translate-x-[-50%] inline-block w-4 h-4 after:content-[''] after:block after:w-4 after:h-4 after:rounded-full after:border after:border-1 after:border-y-white after:border-x-transparent after:animate-spin after:z-10"></div>
        ) : null}
      </div>
    </button>
  );
});
