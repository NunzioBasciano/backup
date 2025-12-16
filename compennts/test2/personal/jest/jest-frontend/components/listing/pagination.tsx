import { TailwindProps } from "@/types";
import ArrowLeftAlt from "@/public/svg/arrow_left_alt.svg";
import ArrowRightAlt from "@/public/svg/arrow_right_alt.svg";

export interface PaginationProps extends TailwindProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps) => {
  const loop = [...Array(totalPages)];

  return (
    <div className="w-full flex justify-end text-sm font-medium">
      <div className="border-[1px] border-grey-blue rounded overflow-hidden flex items-center">
        <button
          disabled={currentPage === 1}
          className="bg-white h-full border-r-[1px] border-grey-blue flex items-center justify-center p-1.5 min-w-[36px] hover:bg-grey-blue disabled:hover:bg-white disabled:text-grey-dark"
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ArrowLeftAlt className="fill-black w-4 h-4" />
        </button>

        {loop.map((value, key) => (
          <div key={key} className="flex items-center">
            {key + 1 === totalPages && currentPage < totalPages - 2 ? (
              <div className="bg-white border-r-[1px] border-grey-blue flex items-center justify-center p-1.5 min-w-[30px]">
                ...
              </div>
            ) : null}
            {Math.abs(currentPage - (key + 1)) <
              getCurrentRange(currentPage, totalPages) ||
            key === 0 ||
            key === totalPages - 1 ? (
              <button
                disabled={currentPage === key + 1}
                className={`border-r-[1px] border-grey-blue flex items-center justify-center p-1.5 min-w-[30px] hover:bg-grey-blue ${
                  currentPage === key + 1
                    ? "hover:bg-violet bg-violet text-white"
                    : "bg-white"
                }`}
                onClick={() => onPageChange(key + 1)}
              >
                {key + 1}
              </button>
            ) : null}
            {key + 1 === 1 && currentPage > 3 ? (
              <div className="bg-white border-r-[1px] border-grey-blue flex items-center justify-center p-1.5 min-w-[30px]">
                ...
              </div>
            ) : null}
          </div>
        ))}

        <button
          disabled={currentPage === totalPages}
          className="bg-white h-full flex items-center justify-center p-1.5 min-w-[36px] hover:bg-grey-blue disabled:hover:bg-white disabled:text-grey-dark"
          onClick={() => onPageChange(currentPage + 1)}
        >
          <ArrowRightAlt className="fill-black w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const getCurrentRange = (currentPage: number, totalPages: number) => {
  if (currentPage === 1 || currentPage === totalPages) {
    return 3;
  }
  return 2;
};
