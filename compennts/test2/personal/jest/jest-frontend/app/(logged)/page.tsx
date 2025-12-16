"use client";

import {
  DashboardInfoCard,
  DashboardTitle,
  DetailsService,
  PageNotification,
} from "@/components";
import { ICON, LABELS } from "@/constants";
import { getUserCompanyMeta, toEuroString } from "@/helpers";
import {
  UseFetchDashboardData,
  UseFetchUser,
  UseFetchUserNotifications,
  UseGetUserSession,
  UseIsLoading,
} from "@/hooks";

import ArrowCircleUp from "@/public/svg/arrow_circle_up.svg";
import ArrowForward from "@/public/svg/arrow_forward.svg";
import Link from "next/link";

export default function Dashboard() {
  const session = UseGetUserSession();
  const isLoading = UseIsLoading();
  const { data: user } = UseFetchUser(session.data?.user.user_data.id);
  const { data: dashboardData, isFetching } = UseFetchDashboardData(
    session.data
  );
  const { data: notifications } = UseFetchUserNotifications(
    "unread",
    session.data
  );

  const company = getUserCompanyMeta(
    session?.data?.user.user_data.user_companies,
    session?.data?.user.user_data.user_meta
  );

  return user ? (
    <div className="flex justify-between">
      <div className="px-5 py-10 2xl:p-10 w-[50%]">
        <DashboardTitle className="mb-8" user={user} session={session.data} />
        {false && //disable notification
          notifications?.map((notify, key) => (
            <PageNotification
              key={key}
              message={notify.message}
              color="yellow"
            />
          ))}

        <div className="w-full h-[1px] bg-grey-blue my-8" />
        {dashboardData && company?.level && company?.level < 3 ? (
          <>
            <div className="grid grid-cols-2 gap-x-4">
              <DashboardInfoCard
                title={LABELS.crediti_clienti}
                subtitle={LABELS.crediti_clienti_subtitle}
                CountComponent={() => (
                  <div className="flex items-center gap-x-2">
                    <div className="text-xs px-1.5 py-1 rounded bg-grey-blue font-semibold">
                      {isLoading || isFetching
                        ? "•••"
                        : dashboardData?.credits.count}
                    </div>
                    <Link
                      href="/invoices?tab=1"
                      className="text-xs text-grey-dark font-medium underline underline-offset-2 first-letter:uppercase"
                    >
                      {LABELS.view_unpaid_invoices}
                    </Link>
                  </div>
                )}
              >
                <div className="flex justify-end items-center">
                  <div className="h-2 w-2 min-h-[8px] min-w-[8px] rounded-full mr-3 bg-red"></div>
                  {isLoading || isFetching ? (
                    <span className="w-[60%] h-[28px] rounded bg-grey-blue animate-pulse "></span>
                  ) : (
                    <span className="text-2.5xl leading-7 font-semibold text-grey-dark truncate">
                      {toEuroString(dashboardData?.credits.total ?? "")}
                    </span>
                  )}
                </div>
              </DashboardInfoCard>

              <DashboardInfoCard
                title={LABELS.controllo_gestione}
                subtitle={LABELS.controllo_gestione_subtitle}
                iconTitle={ICON.elevation}
              >
                <div className="flex justify-end items-center">
                  <ArrowCircleUp className="h-4 w-4 min-h-[16px] min-w-[16px] mr-3" />
                  {isLoading || isFetching ? (
                    <span className="w-[60%] h-[28px] rounded bg-grey-blue animate-pulse "></span>
                  ) : (
                    <span className="text-2.5xl leading-7 font-semibold truncate">
                      {toEuroString(dashboardData?.net_profit ?? "")}
                    </span>
                  )}
                </div>
              </DashboardInfoCard>
            </div>

            {user.user_type === 1 ? (
              <>
                <div className="w-full h-[1px] bg-grey-blue my-8" />

                <div className="grid grid-cols-2 gap-x-4">
                  <DashboardInfoCard
                    title={LABELS.gestione_societa}
                    subtitle={LABELS.gestione_societa_subtitle}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-2.5xl leading-7 font-semibold truncate">
                        {dashboardData?.companies}
                      </span>
                      <Link
                        href="/companies"
                        className="p-1 bg-violet hover:bg-violet-blue rounded"
                      >
                        <ArrowForward className="fill-white h-4 w-4" />
                      </Link>
                    </div>
                  </DashboardInfoCard>

                  <DashboardInfoCard
                    title={LABELS.gestione_operatori}
                    subtitle={LABELS.gestione_operatori_subtitle}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-2.5xl leading-7 font-semibold truncate">
                        {dashboardData?.users}
                      </span>
                      <Link
                        href="/users"
                        className="p-1 bg-violet hover:bg-violet-blue rounded"
                      >
                        <ArrowForward className="fill-white h-4 w-4" />
                      </Link>
                    </div>
                  </DashboardInfoCard>
                </div>
              </>
            ) : null}
          </>
        ) : null}
      </div>
      {user.user_type === 1 ? (
        <div className="w-[40%]">
          <DetailsService session={session.data} sessionLoading={isLoading} />
        </div>
      ) : null}
    </div>
  ) : null;
}
