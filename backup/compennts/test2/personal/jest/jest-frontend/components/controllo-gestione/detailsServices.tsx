import { ICON, LABELS } from "@/constants";
import { toEuroString } from "@/helpers";
import {
  UseFetchCompanyServicesCatTot,
  UseFetchCompanyServicesCatsTot,
} from "@/hooks";
import AddNotes from "@/public/svg/add_notes.svg";
import ArrowDownwardAlt from "@/public/svg/arrow_downward_alt.svg";
import { CompanyServicesByTypeProps, ListPrcErg, TailwindProps } from "@/types";
import * as Accordion from "@radix-ui/react-accordion";
import { Session } from "next-auth";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TagLabel } from "..";

export interface DetailsServiceProps extends TailwindProps {
  session?: Session;
  sessionLoading?: boolean;
  category?: number;
}

export const DetailsService = ({
  className,
  session,
  sessionLoading,
  category,
}: DetailsServiceProps) => {
  // const services = UseGetCompanyServicesByType(session)
  const [services, setServices] = useState<
    CompanyServicesByTypeProps | undefined
  >();

  const [isLoading, setIsLoading] = useState(false);

  const { data: dataServices, isFetching: dataServicesFetching } =
    UseFetchCompanyServicesCatsTot(session);

  const { data: dataService, isFetching: dataServiceFetching } =
    UseFetchCompanyServicesCatTot(category, session);

  useEffect(() => {
    if (category) {
      dataService ? setServices(dataService) : null;
    } else {
      dataServices ? setServices(dataServices) : null;
    }
  }, [dataServices, dataService]);

  useEffect(() => {
    const handleService = (value: any) => {
      setServices(value);
    };

    const handleLoading = (value: any) => {
      setIsLoading(value);
    };

    window.addEventListener("servicesList:ready", (e: any) => {
      handleService(e.detail);
    });
    window.addEventListener("servicesList:loading", (e: any) => {
      handleLoading(e.detail.isLoading);
    });
    window.addEventListener("servicesList:reset", (e: any) => {
      handleService(undefined);
      setServices(dataService);
    });

    return () => {
      window.removeEventListener("servicesList:ready", (e: any) => {
        handleService(e.detail);
      });
      window.removeEventListener("servicesList:loading", (e: any) => {
        handleLoading(e.detail.isLoading);
      });
      window.removeEventListener("servicesList:reset", (e: any) => {
        handleService(undefined);
        setServices(dataService);
      });
    };
  });

  return (
    <div className={`relative min-h-full text-xs font-medium ` + className}>
      <div className="sticky top-header-height pr-5 pt-[51px] pb-5 2xl:pr-10 h-screen-no-header overflow-y-auto">
        {isLoading ||
        sessionLoading ||
        !services ||
        dataServicesFetching ||
        dataServiceFetching ? (
          <div className="animate-pulse mt-1">
            <div className="mb-[25px] h-40 bg-grey-blue rounded"></div>
            <div className="mb-[9px] h-7 bg-grey-blue rounded"></div>
            <div className="mb-[9px] h-7 bg-grey-blue rounded"></div>
            <div className="mb-[9px] h-7 bg-grey-blue rounded"></div>
            <div className="mb-[9px] h-7 bg-grey-blue rounded"></div>
          </div>
        ) : services && services.total_imp > 0 && session ? (
          <div className="bg-white border border-grey-blue rounded p-3.5">
            <div className="flex item-center mb-3.5 py-2.5 border-b-[1px] border-grey-blue">
              <AddNotes className="mr-1 w-5 h-5 min-w-[20px] min-h-[20px] fill-black" />
              <h4 className="text-sm truncate text-grey-600 uppercase ">
                {services.service_type_name ??
                  services.services_cat_name ??
                  `${LABELS.INPUTS.totale} ${LABELS.macro_servizi}`}
              </h4>
            </div>
            <ul className="mb-8">
              <DetailsServiceItemList
                title={LABELS.SERVICES.tot_imponibile}
                value={services.total_imp}
              />
              <DetailsServiceItemList
                title={LABELS.SERVICES.tot_procacciatori}
                value={services.total_pro.amount}
              />
              <DetailsServiceItemList
                title={LABELS.SERVICES.tot_erogatori}
                value={services.total_ero.amount}
              />
              <DetailsServiceItemList
                title={LABELS.SERVICES.tot_residuo}
                value={services.total_res}
              />
              <DetailsServiceItemList
                title={LABELS.SERVICES.tot_fatturato}
                value={services.total_fat}
                icon={ICON.fatturato}
                plusLabel={LABELS.SERVICES.iva_esclusa}
              />
              <DetailsServiceItemList
                title={LABELS.SERVICES.tot_incassato}
                value={services.total_inc}
                icon={ICON.incassato}
                plusLabel={LABELS.SERVICES.iva_esclusa}
              />
            </ul>

            <h4 className="text-sm text-grey-600 mb-3.5 capitalize">
              {LABELS.SERVICES.procacciatori}
            </h4>
            <DetailsServiceAccordion
              list={services.total_pro.list}
              className="mb-8"
            />

            <h4 className="text-sm text-grey-600 mb-3.5 capitalize">
              {LABELS.SERVICES.erogatori}
            </h4>
            <DetailsServiceAccordion list={services.total_ero.list} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export interface DetailsServiceItemListProps extends TailwindProps {
  title: string;
  value: number;
  icon?: any;
  plusLabel?: string;
}

export const DetailsServiceItemList = ({
  className,
  title,
  value,
  icon,
  plusLabel,
}: DetailsServiceItemListProps) => {
  return (
    <li
      className={
        "flex items-center justify-between py-2 border-b-[1px] border-grey-blue " +
        className
      }
    >
      <div className="flex items-center">
        {icon ? (
          <Image
            className="mr-2"
            src={icon}
            width={16}
            height={16}
            alt={title}
            priority
          />
        ) : null}
        <p className="text-grey-dark capitalize">{title}</p>
        {plusLabel ? (
          <TagLabel className="ml-2 uppercase bg-grey-100 text-grey-400">
            {plusLabel}
          </TagLabel>
        ) : null}
      </div>
      {value > 0 ? <span>{toEuroString(value)}</span> : null}
    </li>
  );
};

export interface DetailsServiceAccordionProps extends TailwindProps {
  list: ListPrcErg[];
}

export const DetailsServiceAccordion = ({
  className,
  list,
}: DetailsServiceAccordionProps) => {
  return (
    <Accordion.Root type="multiple" className={className}>
      {list.map((person, key) => (
        <Accordion.Item
          key={key}
          value={person.id.toString()}
          className="overflow-hidden group mb-1.5"
        >
          <Accordion.Header>
            <Accordion.Trigger className="w-full rounded data-[state=open]:rounded-b-none overflow-hidden">
              <DetailsServiceAccordionTrigger person={person} />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp border-[1px] border-t-0 border-grey-100 rounded-b">
            <div className="">
              <div className="flex items-center justify-between px-1.5 py-1 border-b-[1px] border-grey-100 last:border-0">
                <p className="text-grey-400 text-xs uppercase">
                  {LABELS.SERVICES.pagato}
                </p>
                <span className="text-grey-400">
                  {toEuroString(person.paid)}
                </span>
              </div>
              <div className="flex items-center justify-between px-1.5 py-1 border-b-[1px] border-grey-100 last:border-0">
                <p className="text-grey-400 text-xs uppercase">
                  {LABELS.SERVICES.da_pagare}
                </p>
                <span className="text-grey-400">
                  {toEuroString(person.unpaid)}
                </span>
              </div>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
};

export interface DetailsServiceAccordionTriggerProps extends TailwindProps {
  person: ListPrcErg;
}

export const DetailsServiceAccordionTrigger = ({
  className,
  person,
}: DetailsServiceAccordionTriggerProps) => {
  return (
    <div
      className={
        "flex items-center justify-between bg-grey-100 p-2 " + className
      }
    >
      <div className="flex items-center w-[80%]">
        <ArrowDownwardAlt className="fill-grey-400 w-3.5 h-3.5 min-w-[14px] min-h-[14px] group-data-[state=open]:rotate-180 group-data-[disabled]:hidden" />
        <span className="text-xs text-grey-600 font-medium truncate mx-1">
          {person.name}
        </span>
      </div>

      <span className="text-grey-600">{toEuroString(person.amount)}</span>
    </div>
  );
};
