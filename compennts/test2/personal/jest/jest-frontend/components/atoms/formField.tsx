import { TailwindProps, WithChildren } from "@/types";
import * as Form from "@radix-ui/react-form";

export interface FormFieldProps extends TailwindProps, WithChildren {
  name?: string;
  label?: string;
}

export const FormField = ({
  className,
  children,
  name,
  label,
}: FormFieldProps) => {
  return (
    <Form.Field
      className={"FormField relative " + className}
      name={name ?? label ?? ""}
    >
      {label ? (
        <div
          className={`flex items-center justify-between ${label ? "mb-2" : ""}`}
        >
          <Form.Label className="text-xs text-grey-dark uppercase font-medium truncate">
            {label}
          </Form.Label>
        </div>
      ) : null}
      {children}
    </Form.Field>
  );
};
