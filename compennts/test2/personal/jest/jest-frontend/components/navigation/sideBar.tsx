"use client";
import { CompanySelect, NavList, YearSelect } from "@/components";
import { LABELS, QUERY_KEYS } from "@/constants";
import { getUserTextMeta } from "@/helpers";
import { UseFetchMetaUser, UseFetchUser } from "@/hooks";
import { publicRuntimeConfig } from "@/next.config.js";
import Logo from "@/public/svg/logo.svg";
import { TailwindProps } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { Session } from "next-auth";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useUpdateEffect } from "usehooks-ts";

export interface SideBarProps extends TailwindProps {
  session: Session;
  updateSession: (value: any) => void;
  uploadStatus?: string | null;
}

export const SideBar = ({
  className,
  session,
  updateSession,
  uploadStatus,
}: SideBarProps) => {
  const queryClient = useQueryClient();

  const { data: meta, refetch: refetchMeta } = UseFetchMetaUser(
    session.user.user_data.id
  );
  const { data: user, refetch: refetchUser } = UseFetchUser(
    session?.user.user_data.id
  );

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (session) {
      queryClient.setQueryData<Session>(QUERY_KEYS.SESSION, session);
    }
  }, [session, queryClient]);

  const updateSessionFunction = async () => {
    updateSession({
      ...session,
      user: {
        ...session?.user,
        user_data: {
          ...session?.user.user_data,
          user_meta: meta,
        },
      },
    });
  };

  useEffect(() => {
    refetchMeta();
    refetchUser();
  }, [router, pathname]);

  useEffect(() => {
    const metaText = getUserTextMeta(meta);
    const html = document.querySelector("html");
    if (html) {
      html.setAttribute("class", "");
      html.classList.add(`font-${metaText?.meta_value}`);
    }
  }, [meta]);

  useUpdateEffect(() => {
    router.refresh();
  }, [session]);

  return (
    <aside
      className={
        `fixed top-0 left-0 z-30 w-sidebar h-screen transition-transform ` +
        className
      }
      aria-label="Sidebar"
    >
      <div className="flex flex-col justify-between h-full px-5 py-4 overflow-y-auto bg-grey-light border-r-[1px] border-grey-blue">
        <div className="mb-5">
          <div className="relative mb-9">
            <Logo className="mb-5 w-10" />
            {process.env.VERCEL_ENV === "preview" ||
            process.env.VERCEL_ENV === "development" ? (
              <div className="absolute bottom-0 right-0 py-1 px-1.5 max-w-fit text-2xs leading-2xs font-medium text-[#E3E4E6] rounded bg-[#2D2F31]">
                DEV Mode
              </div>
            ) : null}
          </div>

          <div className="p-[2px] rounded bg-grey-blue mb-10">
            <span className="inline-block text-2xs font-medium uppercase p-2">
              {LABELS.COMPANIES.azienda_selez}
            </span>
            {session && meta && user ? (
              <CompanySelect
                session={session}
                meta={meta}
                refetchMeta={refetchMeta}
                user={user}
                updateSession={updateSessionFunction}
                className="mb-[2px]"
              />
            ) : (
              <div className="bg-blue animate-pulse pt-[46px] rounded mb-[2px]" />
            )}
            {session && meta ? (
              <YearSelect
                session={session}
                meta={meta}
                refetchMeta={refetchMeta}
                updateSession={updateSessionFunction}
              />
            ) : (
              <div className="bg-white animate-pulse pt-[38px] rounded" />
            )}
          </div>

          {session && meta && user ? (
            <NavList session={session} meta={meta} user={user} />
          ) : null}
        </div>

        <div className="">
          {uploadStatus === "100" ? (
            <>
              <p className="text-xs font-medium first-letter:uppercase mb-1 text-grey-dark">
                {LABELS.import_loading}
              </p>
              <div className="h-1.5 w-full overflow-hidden bg-grey-blue rounded">
                <div
                  className="h-full w-1/2 bg-blue animate-progress"
                  style={{ transform: `translateX(-${100}%)` }}
                />
              </div>
            </>
          ) : null}
          <span className="text-2xs text-grey-dark">
            v. {publicRuntimeConfig?.version}
          </span>
        </div>
      </div>
    </aside>
  );
};
