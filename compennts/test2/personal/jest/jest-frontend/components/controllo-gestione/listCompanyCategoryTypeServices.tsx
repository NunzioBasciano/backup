import { TagLabel } from "@/components";
import { getUserYearMeta } from "@/helpers";
import { UseFetchCategoryCompanyServices } from "@/hooks";
import AddNotes from "@/public/svg/add_notes.svg";
import ArrowDownwardAlt from "@/public/svg/arrow_downward_alt.svg";
import { TailwindProps } from "@/types";
import { Session } from "next-auth";
import Link from "next/link";

export interface ListCompanyCategoryTypeServicesProps extends TailwindProps {
  session?: Session;
  isLoading?: boolean;
}

export const ListCompanyCategoryTypeServices = ({
  className,
  session,
  isLoading,
}: ListCompanyCategoryTypeServicesProps) => {
  const loop = [...Array(2)];

  const { data: categoryServices, isFetching } =
    UseFetchCategoryCompanyServices(session);

  return categoryServices && !isFetching && !isLoading ? (
    <div className={className}>
      {categoryServices?.map((category, key) =>
        category.id === 13 &&
        getUserYearMeta(session?.user.user_data.user_meta)?.meta_value &&
        parseInt(
          getUserYearMeta(session?.user.user_data.user_meta)?.meta_value ?? ""
        ) > 2023 ? null : (
          <Link
            key={key}
            data-disabled={category.tot_services_type > 0 ? false : true}
            href={`/management-control/${category.id}`}
            className="group flex items-center justify-between p-2.5 border-b-[1px] border-grey-blue data-[disabled=true]:text-grey-dark data-[disabled=true]:pointer-events-none hover:bg-grey-blue"
          >
            <div className="flex items-center w-[90%]">
              <AddNotes className="fill-black w-5 h-5 min-w-[20px] min-h-[20px] group-data-[disabled=true]:fill-grey-dark" />
              <p className="text-sm font-medium truncate mx-1 group-hover:underline group-data-[disabled=true]:no-underline">
                {category.description}
              </p>
              <TagLabel noTruncate>{category.tot_services_type}</TagLabel>
            </div>

            <ArrowDownwardAlt className="fill-black w-4 h-4 -rotate-90 group-data-[disabled]:fill-grey-dark" />
          </Link>
        )
      )}
    </div>
  ) : (
    <div className="animate-pulse mt-5">
      {loop.map((value, key) => (
        <div
          key={key}
          className="mb-[11px] h-[30px] bg-grey-blue rounded"
        ></div>
      ))}
    </div>
  );
};
