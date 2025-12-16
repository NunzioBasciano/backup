import { TailwindProps } from "@/types";

export interface FormSectionTitleProps extends TailwindProps {
  label?: string;
}

export const FormSectionTitle = ({
  className,
  label,
}: FormSectionTitleProps) => {
  return (
    <div className={"flex items-center py-5 " + className}>
      {label ? (
        <p className=" min-w-max mr-6 text-xs font-medium first-letter:uppercase">
          {label}
        </p>
      ) : null}
      <div className="w-full h-[1px] bg-grey-blue" />
    </div>
  );
};
