import { LABELS } from "@/constants";
import { UseFetchCompanies, UseFetchDomains, UseFetchUsers } from "@/hooks";
import Add from "@/public/svg/add.svg";
import Apartament from "@/public/svg/apartment.svg";
import { CompanyProps, TailwindProps } from "@/types";
import * as Tabs from "@radix-ui/react-tabs";
import { Session } from "next-auth";
import { useState } from "react";
import { useEffectOnce } from "usehooks-ts";
import { TagLabel, UpdateCompaniesForm } from "..";

export interface ListCompaniesProps extends TailwindProps {
  session?: Session;
  isLoading?: boolean;
}

export const ListCompanies = ({
  className,
  session,
  isLoading,
}: ListCompaniesProps) => {
  const loop = [...Array(2)];

  const { data: companies, isFetching, refetch } = UseFetchCompanies();

  const { data: dom_regime_fiscale_array } = UseFetchDomains("regime_fiscale");
  const { data: dom_stato_liquidazione_array } =
    UseFetchDomains("stato_liquidazione");
  const { data: all_users } = UseFetchUsers();

  const [value, setValue] = useState("");

  useEffectOnce(() => {
    const handleEvent = () => {
      setValue(LABELS.COMPANIES.new_company);
    };

    window.addEventListener("item:add", handleEvent);

    return () => {
      window.removeEventListener("item:add", handleEvent);
    };
  });

  return (
    <div className={className}>
      <Tabs.Root
        value={value}
        onValueChange={(value) => setValue(value)}
        className="relative flex justify-between min-h-screen-no-header"
      >
        <Tabs.List
          className="px-5 py-10 2xl:p-10"
          style={{ width: "calc(60% - 1px)" }}
        >
          <div className="grid grid-cols-2 gap-4 text-sm">
            {companies && !isFetching ? (
              <>
                {companies.map((company, key) => (
                  <Tabs.Trigger
                    key={key}
                    value={company.id.toString()}
                    className="overflow-hidden group w-full"
                  >
                    <ListCompaniesItem company={company} />
                  </Tabs.Trigger>
                ))}
                <Tabs.Trigger
                  value={LABELS.COMPANIES.new_company}
                  className="overflow-hidden group w-full"
                >
                  <div className="flex flex-col items-center justify-center p-10 min-h-[180px] border-[1px] border-dashed border-grey-blue rounded">
                    <span className="block mb-2.5 first-letter:uppercase font-semibold">
                      {LABELS.COMPANIES.new_company}
                    </span>
                    <Add className="w-10 h-10 min-w-[40px] min-h-[40px]" />
                  </div>
                </Tabs.Trigger>
              </>
            ) : (
              loop.map((value, key) => (
                <div
                  key={key}
                  className="w-full h-[214px] bg-grey-blue rounded animate-pulse"
                ></div>
              ))
            )}
          </div>
        </Tabs.List>

        <div className="relative min-h-full py-10">
          <div className="h-full border-r-[1px] border-dashed border-grey-blue" />
        </div>

        {companies &&
          !isFetching &&
          companies.map((company, key) => (
            <Tabs.Content
              key={key}
              value={company.id.toString()}
              className="w-[40%]"
            >
              <div className="relative min-h-full text-sm">
                <div className="sticky top-header-height p-10 h-screen-no-header overflow-y-auto">
                  <UpdateCompaniesForm
                    company={company}
                    refetchCompanies={() => {
                      refetch();
                      setValue("");
                    }}
                    all_users={all_users}
                    dom_regime_fiscale_array={dom_regime_fiscale_array}
                    dom_stato_liquidazione_array={dom_stato_liquidazione_array}
                  />
                </div>
              </div>
            </Tabs.Content>
          ))}
        <Tabs.Content value={LABELS.COMPANIES.new_company} className="w-[40%]">
          <div className="relative min-h-full text-sm">
            <div className="sticky top-header-height p-10 h-screen-no-header overflow-y-auto">
              <UpdateCompaniesForm
                refetchCompanies={() => {
                  refetch();
                  setValue("");
                }}
                all_users={all_users}
                dom_regime_fiscale_array={dom_regime_fiscale_array}
                dom_stato_liquidazione_array={dom_stato_liquidazione_array}
              />
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
};

export interface ListCompaniesItemProps extends TailwindProps {
  company: CompanyProps;
}

export const ListCompaniesItem = ({
  className,
  company,
}: ListCompaniesItemProps) => {
  return (
    <div
      className={
        `bg-white rounded p-5 flex flex-col justify-between h-full group-data-[state=active]:bg-grey-blue ` +
        className
      }
    >
      <div className="mb-14">
        <span className="block w-full text-start font-semibold group-hover:underline">
          {company.ragione_sociale}
        </span>
        <div className="flex items-center mb-3">
          <Apartament className="fill-grey-dark min-w-[16px] min-h-[16px] w-[16px] h-[16px] mr-1" />
          <span className="text-xs text-grey-dark">
            {company.partita_iva ? company.id_paese + company.partita_iva : "-"}
          </span>
        </div>
        <div className="flex justify-start">
          <TagLabel className="uppercase group-data-[state=active]:bg-white">
            {company.tipo_fattura.descr}
          </TagLabel>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-grey-dark first-letter:capitalize">
          {LABELS.COMPANIES.operatori_associati}
        </span>
        <span className="text-2xl font-semibold">{company.users.length}</span>
      </div>
    </div>
  );
};
