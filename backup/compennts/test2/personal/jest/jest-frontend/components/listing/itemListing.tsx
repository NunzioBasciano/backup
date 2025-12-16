import { TailwindProps, WithChildren } from "@/types";
import Image from "next/image";
import Link from "next/link";

export interface RowListingProps extends TailwindProps, WithChildren {
  isLink?: boolean;
  isChecking?: boolean;
  itemsStart?: boolean;
}

export const RowListing = ({
  className,
  children,
  isLink,
  isChecking,
  itemsStart,
}: RowListingProps) => {
  return (
    <div
      className={
        `relative grid grid-cols-12 gap-6 py-4 ${
          isChecking ? "px-10" : "pl-2.5 pr-10"
        } ${
          itemsStart ? "items-start" : "items-center"
        } border-b-[1px] border-grey-blue ${isLink ? "hover:bg-white" : ""} ` +
        className
      }
    >
      {children}
    </div>
  );
};

export interface ItemListingProps extends TailwindProps, WithChildren {
  columnValue: number;
  icon?: string;
  isLink?: boolean;
  href?: string;
  truncate?: boolean;
}

export const ItemListing = ({
  className,
  children,
  columnValue,
  icon,
  isLink,
  href,
  truncate,
}: ItemListingProps) => {
  return (
    <>
      {isLink ? (
        <Link
          href={href ?? "#"}
          className={
            `text-start col-span-${columnValue} hover:underline ${
              truncate ? "truncate" : ""
            } ` + className
          }
          style={{ gridColumn: `span ${columnValue}` }}
        >
          {children}
        </Link>
      ) : (
        <div
          className={
            `text-start col-span-${columnValue} ${
              icon ? "flex items-center" : ""
            } ${truncate ? "truncate" : ""} ` + className
          }
          style={{ gridColumn: `span ${columnValue}` }}
        >
          {icon ? (
            <Image
              className="mr-2"
              src={icon}
              width={18}
              height={18}
              alt=""
              priority
            />
          ) : null}
          <span className={`block ${truncate ? "truncate" : ""}`}>
            {children}
          </span>
        </div>
      )}
    </>
  );
};
