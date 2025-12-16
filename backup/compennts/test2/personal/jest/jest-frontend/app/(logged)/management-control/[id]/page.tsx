"use client";

import { DetailsService, ListCompanyTypeServices } from "@/components";
import { UseGetUserSession, UseIsLoading } from "@/hooks";

export default function ManagementControlPage({
  params,
}: {
  params: { id: string };
}) {
  const session = UseGetUserSession();
  const isLoading = UseIsLoading();

  return (
    <div className="relative flex justify-between">
      <div className="p-5 2xl:p-10" style={{ width: "calc(70% - 1px)" }}>
        <ListCompanyTypeServices
          session={session.data}
          isLoading={isLoading}
          category={parseInt(params.id)}
        />
      </div>

      <div className="w-[30%]">
        <DetailsService session={session.data} category={parseInt(params.id)} />
      </div>
    </div>
  );
}
