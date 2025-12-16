import { LABELS } from "@/constants";
import { toEuroString, toStandardDate } from "@/helpers";
import { UseFetchCompanyServicesByType } from "@/hooks";
import Erogatore from "@/public/svg/erogatore-icon.svg";
import Error from "@/public/svg/error.svg";
import Fatturato from "@/public/svg/fatturato.svg";
import Incassato from "@/public/svg/incassato.svg";
import NorthEast from "@/public/svg/north_east.svg";
import Procacciatore from "@/public/svg/procacciatore-icon.svg";
import {
  CompanyServiceByTypeProps,
  CompanyServicesByTypeProps,
  TailwindProps,
} from "@/types";
import Link from "next/link";
import { useEffect } from "react";
import { Tooltip } from "../atoms/tooltip";

export interface ListServicesByTypeProps extends TailwindProps {
  serviceTypeId: number;
  servizi_non_fatturati: boolean;
  servizi_non_incassati: boolean;
}

export const ListServicesByType = ({
  serviceTypeId,
  servizi_non_fatturati,
  servizi_non_incassati,
}: ListServicesByTypeProps) => {
  const { data: servicesList, isFetching } =
    UseFetchCompanyServicesByType(serviceTypeId);

  const loop = [...Array(3)];

  useEffect(() => {
    const servicesTypeEventData = new CustomEvent<
      CompanyServicesByTypeProps | undefined
    >("servicesList:ready", { detail: servicesList });
    const servicesTypeEventLoading = new CustomEvent("servicesList:loading", {
      detail: { isLoading: isFetching },
    });

    window.dispatchEvent(servicesTypeEventData);
    window.dispatchEvent(servicesTypeEventLoading);
  }, [servicesList, isFetching]);

  return (
    <>
      {servicesList && servicesList.services && !isFetching ? (
        <div className="grid grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 gap-x-2 gap-y-3 text-grey-dark text-2xs leading-2xs font-medium">
          {servicesList.services.map((service, key) =>
            (!servizi_non_fatturati && !servizi_non_incassati) ||
            (servizi_non_fatturati && !service.fat) ||
            (servizi_non_incassati && !service.inc) ? (
              <ListServicesByTypeItem
                key={key}
                service={service}
                type_name={servicesList.service_type_name}
              />
            ) : null
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-2 text-grey-dark text-xs font-medium h-[293px] overflow-hidden">
          {loop.map((value, key) => (
            <div
              key={key}
              className="w-full h-[293px] bg-grey-blue rounded animate-pulse"
            ></div>
          ))}
        </div>
      )}
    </>
  );
};

export interface ListServicesByTypeItemProps extends TailwindProps {
  service: CompanyServiceByTypeProps;
  type_name: string;
}

export const ListServicesByTypeItem = ({
  className,
  service,
  type_name,
}: ListServicesByTypeItemProps) => {
  const container = document.getElementById("list-type-services-root");
  return (
    <div
      className={
        "border-[1px] border-grey-100 rounded overflow-hidden bg-white p-2.5 pt-3.5 " +
        className
      }
    >
      <div className="flex items-center justify-between mb-2.5 max-w-full min-h-[22px]">
        <div className="text-sm leading-3 text-grey-500 truncate mr-2">
          {service.client.name}
        </div>
        {service.invoice_id ? (
          <Link
            href={`/invoices/${service.invoice_id}/viewer`}
            className="border border-grey rounded p-0.5"
          >
            <NorthEast className="w-4 h-4 min-w-[16px] min-h-[16px] fill-grey-500" />
          </Link>
        ) : null}
      </div>

      <div className="pt-3.5 px-2.5 rounded bg-grey-light mb-2.5">
        <div className="mb-3.5">
          <div className="text-grey-400 text-2xs font-semibold mb-2.5 uppercase truncate">
            {type_name}
          </div>
          <Tooltip text={service.note} collisionElement={container}>
            <div className="text-grey-300 text-xs line-clamp-2 min-h-[32px]">
              {service.note}
            </div>
          </Tooltip>
        </div>
        <div className="flex items-center justify-between py-2 border-b-[1px] border-grey-blue">
          <span className="text-grey-400 font-medium uppercase">
            {LABELS.SERVICES.imponibile}
          </span>
          <span className="text-xs font-medium text-grey-600">
            {toEuroString(service.imp)}
          </span>
        </div>
        <div className="flex items-center justify-between py-1.5 border-b-[1px] border-grey-blue">
          <div className="flex items-center truncate">
            <Erogatore className="min-w-[28px] mr-1" />
            <span className="text-blue font-medium uppercase truncate mr-2">
              {service.ero.name}
            </span>
          </div>
          <span className="text-grey-400 font-medium">
            {toEuroString(service.ero.prc)}
          </span>
        </div>
        <div className="flex items-center justify-between py-1.5 border-b-[1px] border-grey-blue">
          <div className="flex items-center truncate">
            <Procacciatore className="min-w-[28px] mr-1" />
            <span className="text-blue font-medium uppercase truncate mr-2">
              {service.pro.name}
            </span>
          </div>
          <span className="text-grey-400 font-medium">
            {toEuroString(service.pro.prc)}
          </span>
        </div>
        <div className="flex items-center justify-between py-2 border-b-[1px] border-grey-blue">
          <span className="text-grey-400 font-medium uppercase">
            {LABELS.SERVICES.residuo}
          </span>
          <span className="text-grey-600 font-medium">
            {toEuroString(service.res)}
          </span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <div className="flex items-center">
            {service.fat ? (
              <Fatturato className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1" />
            ) : null}
            {service.inc ? (
              <Incassato className="w-4 h-4 min-w-[16px] min-h-[16px] mr-1" />
            ) : null}
            {!service.fat && !service.inc ? (
              <Error className="w-4 h-4 min-w-[16px] min-h-[16px]" />
            ) : null}
          </div>
          <span className="text-grey-400 font-medium uppercase">
            {toStandardDate(service.date, true)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-grey-400 font-medium uppercase truncate">
          {service.operator.name}
        </span>
        {/* <TagLabel
          className="uppercase text-2xs leading-3xs text-grey-400 bg-grey-light"
          noMinH
        >
          {LABELS.INPUTS.operatore}
        </TagLabel> */}
      </div>
    </div>
  );
};
