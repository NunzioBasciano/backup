import { TailwindProps, WithChildren } from "@/types";

export interface TagLabelProps extends TailwindProps, WithChildren {
  border?: boolean;
  padding?: string;
  noMinH?: boolean;
  noTruncate?: boolean;
  inline_table?: boolean;
  tag?: string;
}

export const TagLabel = ({
  className,
  children,
  border,
  padding,
  noMinH,
  noTruncate,
  inline_table,
  tag,
}: TagLabelProps) => {
  return (
    <div
      className={
        ` ${inline_table ? "inline-table" : "block"} ${
          padding ? "p-[" + padding + "]" : "p-1"
        } ${
          !noTruncate ? "truncate" : ""
        } max-w-fit text-2xs leading-2xs text-grey-dark font-medium rounded-full min-w-[1.125rem] ${
          !noMinH ? "min-h-[1.125rem]" : ""
        } flex items-center justify-center bg-grey-blue ${
          border ? "border-[1px] border-grey-blue" : ""
        } ` + className
      }
    >
      {tag ? (
        <div className={` flex items-center ${!noTruncate ? "truncate" : ""}`}>
          <span
            className={`w-[8px] h-[8px] min-w-[8px] min-h-[8px] rounded-full mr-1 ${tag} `}
          />
          <span className={`block ${!noTruncate ? "truncate" : ""}`}>
            {children}
          </span>
        </div>
      ) : (
        <span className={`block ${!noTruncate ? "truncate" : ""}`}>
          {children}
        </span>
      )}
    </div>
  );
};
