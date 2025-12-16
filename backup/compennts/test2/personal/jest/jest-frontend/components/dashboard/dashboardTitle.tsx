import { LABELS } from "@/constants";
import { getUserCompanyMeta, getUserYearMeta } from "@/helpers";
import { TailwindProps, UsersProps } from "@/types";
import { Session } from "next-auth";
import { TagLabel } from "..";

export interface DashboardTitleProps extends TailwindProps {
  user: UsersProps;
  session?: Session;
}

export const DashboardTitle = ({
  className,
  user,
  session,
}: DashboardTitleProps) => {
  return (
    <div className={className}>
      <h2 className="text-3xl font-semibold first-letter:uppercase mb-1">
        {LABELS.ciao} {user?.firstname},
      </h2>
      <div className="flex items-center flex-wrap">
        <p className="flex items-center flex-wrap text-sm text-grey-dark font-medium">
          <span className="mr-1.5">{LABELS.panoramica}</span>
          <span className="underline underline-offset-2 mr-2">
            {
              getUserCompanyMeta(
                user.companies,
                session?.user.user_data.user_meta
              )?.name
            }
          </span>
          <TagLabel>
            {getUserYearMeta(session?.user.user_data.user_meta)?.meta_value}
          </TagLabel>
        </p>
      </div>
    </div>
  );
};
