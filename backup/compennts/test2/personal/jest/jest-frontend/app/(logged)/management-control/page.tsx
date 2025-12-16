"use client";

import { DetailsService } from "@/components";
import { ListCompanyCategoryTypeServices } from "@/components/controllo-gestione/listCompanyCategoryTypeServices";
import { LABELS } from "@/constants";
import { UseGetUserSession, UseIsLoading } from "@/hooks";

export default function ManagementControlPage() {
  const session = UseGetUserSession();
  const isLoading = UseIsLoading();

  return (
    <div className="relative flex justify-between">
      <div className="p-5 2xl:p-10" style={{ width: "calc(70% - 1px)" }}>
        <div className="text-sm text-grey-dark font-medium uppercase py-2.5 border-b border-b-grey-blue">
          {LABELS.macro_servizi}
        </div>
        <ListCompanyCategoryTypeServices
          className="mt-5"
          session={session.data}
          isLoading={isLoading}
        />
      </div>
      <div className="w-[30%]">
        <DetailsService session={session.data} sessionLoading={isLoading} />
      </div>
    </div>
  );
}
