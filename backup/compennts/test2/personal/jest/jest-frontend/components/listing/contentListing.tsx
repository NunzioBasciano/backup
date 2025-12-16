import { TailwindProps, WithChildren } from "@/types";
import * as Tabs from "@radix-ui/react-tabs";
import { Dispatch, SetStateAction } from "react";
import { Pagination } from ".";

export interface ContentListingProps extends TailwindProps, WithChildren {
  value: string;
  totalPage?: number;
  currentPage: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  isFetching?: boolean;
}

export const ContentListing = ({
  className,
  children,
  value,
  totalPage,
  currentPage,
  setCurrentPage,
  isFetching,
}: ContentListingProps) => {
  return (
    <Tabs.Content value={value} className={`relative ` + className}>
      <div className="mb-20">{children}</div>
      {totalPage && totalPage > 1 && !isFetching ? (
        <Pagination
          totalPages={totalPage}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      ) : null}
    </Tabs.Content>
  );
};
