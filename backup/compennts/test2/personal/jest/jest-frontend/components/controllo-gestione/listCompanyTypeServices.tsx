import { Checkbox, ListServicesByType, TagLabel } from "@/components";
import { LABELS, QUERY_KEYS } from "@/constants";
import { findDomains } from "@/helpers";
import { UseFetchCategoryCompanyServicesType, UseFetchDomains } from "@/hooks";
import AddNotes from "@/public/svg/add_notes.svg";
import ArrowDownwardAlt from "@/public/svg/arrow_downward_alt.svg";
import East from "@/public/svg/east.svg";
import { CompanyServicesTypeProps, TailwindProps } from "@/types";
import * as Accordion from "@radix-ui/react-accordion";
import { useIsFetching } from "@tanstack/react-query";
import { Session } from "next-auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

function scrollToAccordion(element: EventTarget & HTMLDivElement) {
  if (element.dataset["state"] !== "open") {
    setTimeout(() => {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }, 500);
  }
}

export interface ListCompanyTypeServicesProps extends TailwindProps {
  session?: Session;
  isLoading?: boolean;
  category: number;
}

export const ListCompanyTypeServices = ({
  className,
  session,
  isLoading,
  category,
}: ListCompanyTypeServicesProps) => {
  const router = useRouter();

  const { data: servicesType, isFetching } =
    UseFetchCategoryCompanyServicesType(category, session);
  const isFetchingServices = useIsFetching({
    queryKey: QUERY_KEYS.COMPANY_SERVICES_BY_TYPE,
  });

  const { data: dom_cat_service_type_array } =
    UseFetchDomains("cat_service_type");

  const [servizi_non_fatturati, set_servizi_non_fatturati] = useState(false);
  const [servizi_non_incassati, set_servizi_non_incassati] = useState(false);

  const loop = [...Array(2)];

  const servicesTypeEventReset = new CustomEvent("servicesList:reset", {
    detail: {},
  });

  useEffect(() => {
    window.dispatchEvent(servicesTypeEventReset);
  }, [session, isLoading]);

  useUpdateEffect(() => {
    router.push("/management-control");
  }, [session]);

  return (
    <div id="list-type-services-root" className={`flex-col ` + className}>
      <div className="z-[5] sticky top-header-height text-sm font-medium uppercase py-2.5 mb-5 border-b border-b-grey-blue bg-grey-light flex items-center justify-between">
        <div className="flex items-center">
          <Link
            href="/management-control"
            className="text-grey-dark hover:underline whitespace-nowrap"
          >
            {LABELS.macro_servizi}
          </Link>
          <East className="w-4 h-4 min-w-[16px] min-h-[16px] fill-grey-dark mx-2.5" />
          <span className="whitespace-nowrap">
            {findDomains(category, dom_cat_service_type_array)}
          </span>
        </div>
        <div className="flex items-center">
          <Checkbox
            id={`servizi_non_fatturati`}
            label={LABELS.SERVICES.servizi_non_fatturati}
            checked={servizi_non_fatturati}
            onCheckedChange={(value) => set_servizi_non_fatturati(value)}
            className="mx-4"
          />
          <Checkbox
            id={`servizi_non_incassati`}
            label={LABELS.SERVICES.servizi_non_incassati}
            checked={servizi_non_incassati}
            onCheckedChange={(value) => set_servizi_non_incassati(value)}
          />
        </div>
      </div>
      {servicesType &&
      !isFetching &&
      dom_cat_service_type_array &&
      !isLoading ? (
        <>
          <Accordion.Root
            type="single"
            collapsible
            disabled={isFetchingServices > 0}
            onValueChange={(value) => {
              if (value.length <= 0) {
                window.dispatchEvent(servicesTypeEventReset);
              }
            }}
          >
            {servicesType?.map((serviceType, key) => (
              <Accordion.Item
                key={key}
                value={serviceType.service_type_name}
                className="overflow-hidden group"
                disabled={serviceType.tot_services <= 0}
                onClick={(e) => scrollToAccordion(e.currentTarget)}
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full">
                    <CompanyTypeServicesItem serviceType={serviceType} />
                  </Accordion.Trigger>
                </Accordion.Header>

                <Accordion.Content className="data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp py-2.5 mb-9">
                  <ListServicesByType
                    serviceTypeId={serviceType.service_type_id}
                    servizi_non_fatturati={servizi_non_fatturati}
                    servizi_non_incassati={servizi_non_incassati}
                  />
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </>
      ) : (
        <div className="animate-pulse mt-1">
          {loop.map((value, key) => (
            <div
              key={key}
              className="mb-[11px] h-[30px] bg-grey-blue rounded"
            ></div>
          ))}
        </div>
      )}
    </div>
  );
};

export interface CompanyTypeServicesItemProps extends TailwindProps {
  serviceType: CompanyServicesTypeProps;
}

export const CompanyTypeServicesItem = ({
  serviceType,
}: CompanyTypeServicesItemProps) => {
  return (
    <div className="flex items-center justify-between p-2.5 border-b-[1px] border-grey-blue group-data-[disabled]:text-grey-dark">
      <div className="flex items-center w-[90%]">
        <AddNotes className="fill-black w-5 h-5 min-w-[20px] min-h-[20px] group-data-[disabled]:fill-grey-dark" />
        <p className="text-sm font-medium truncate mx-1 group-hover:underline group-data-[disabled]:no-underline uppercase">
          {serviceType.service_type_name}
        </p>
        <TagLabel noTruncate>{serviceType.tot_services}</TagLabel>
      </div>

      <ArrowDownwardAlt className="fill-black w-4 h-4 group-data-[state=open]:rotate-180 group-data-[disabled]:fill-grey-dark" />
    </div>
  );
};
