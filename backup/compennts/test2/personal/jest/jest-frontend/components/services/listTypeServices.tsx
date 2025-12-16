import { TagLabel, UpdateTypeServiceForm } from "@/components";
import { LABELS } from "@/constants";
import { UseFetchServicesType } from "@/hooks";
import AddNotes from "@/public/svg/add_notes.svg";
import ArrowDownwardAlt from "@/public/svg/arrow_downward_alt.svg";
import { ServicesTypeProps, TailwindProps } from "@/types";
import * as Tabs from "@radix-ui/react-tabs";
import { Session } from "next-auth";
import { useState } from "react";
import { useEffectOnce } from "usehooks-ts";

function scrollToAccordion(element: EventTarget & HTMLButtonElement) {
  if (element.dataset["state"] !== "open") {
    setTimeout(() => {
      const headerOffset = 110;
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

export interface ListTypeServiceProps extends TailwindProps {
  session?: Session;
  isLoading?: boolean;
}

export const ListTypeServices = ({
  className,
  session,
  isLoading,
}: ListTypeServiceProps) => {
  const {
    data: servicesType,
    isFetching,
    refetch,
  } = UseFetchServicesType(session);
  const [value, setValue] = useState("");

  const loop = [...Array(2)];

  useEffectOnce(() => {
    const handleEvent = () => {
      setValue(LABELS.SERVICES.create_new_service);
    };

    window.addEventListener("item:add", handleEvent);

    return () => {
      window.removeEventListener("item:add", handleEvent);
    };
  });

  return (
    <div className={`flex-col ` + className}>
      {servicesType && !isFetching && !isLoading && session ? (
        <Tabs.Root
          value={value}
          onValueChange={(value) => setValue(value)}
          className="relative flex justify-between min-h-screen-no-header"
        >
          <Tabs.List
            className="px-5 py-10 2xl:p-10"
            style={{ width: "calc(70% - 1px)" }}
          >
            {servicesType
              ?.filter((servicesType) => servicesType.is_active > 0)
              .map((serviceType, key) => (
                <Tabs.Trigger
                  key={key}
                  value={serviceType.id.toString()}
                  className="overflow-hidden group w-full"
                  onClick={(e) => scrollToAccordion(e.currentTarget)}
                >
                  <TypeServicesItem
                    className="border-b-[1px]"
                    serviceType={serviceType}
                  />
                </Tabs.Trigger>
              ))}

            <TypeServicesDisactive servicesType={servicesType} />

            <Tabs.Trigger
              id={LABELS.SERVICES.create_new_service}
              value={LABELS.SERVICES.create_new_service}
              className="overflow-hidden group w-full"
            />
          </Tabs.List>

          <div className="relative min-h-full py-10">
            <div className="h-full border-r-[1px] border-dashed border-grey-blue" />
          </div>

          {servicesType?.map((serviceType, key) => (
            <Tabs.Content
              key={key}
              value={serviceType.id.toString()}
              className="w-[30%]"
            >
              <div className="relative min-h-full text-sm">
                <div className="sticky top-header-height px-5 py-10 2xl:p-10 h-screen-no-header overflow-y-auto">
                  <UpdateTypeServiceForm
                    session={session}
                    serviceType={serviceType}
                    refetchType={refetch}
                  />
                </div>
              </div>
            </Tabs.Content>
          ))}
          <Tabs.Content
            value={LABELS.SERVICES.create_new_service}
            className="w-[30%]"
          >
            <div className="relative min-h-full text-sm">
              <div className="sticky top-header-height px-5 py-10 2xl:p-10 h-screen-no-header overflow-y-auto">
                <UpdateTypeServiceForm
                  session={session}
                  refetchType={refetch}
                />
              </div>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      ) : (
        <div
          className="px-5 py-10 2xl:p-10 animate-pulse"
          style={{ width: "calc(70% - 1px)" }}
        >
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

export interface TypeServicesDisactiveProps extends TailwindProps {
  servicesType: ServicesTypeProps[];
}

export const TypeServicesDisactive = ({
  className,
  servicesType,
}: TypeServicesDisactiveProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {servicesType?.filter((servicesType) => servicesType.is_active <= 0)
        .length > 0 ? (
        <button
          className="w-full flex items-center justify-between text-xs text-grey-dark font-medium uppercase p-2.5 mt-5"
          onClick={(e) => {
            setOpen(!open);
            scrollToAccordion(e.currentTarget);
          }}
        >
          <span>{LABELS.servizi_non_attivi}</span>
          <ArrowDownwardAlt
            className={`fill-grey-dark w-4 h-4 group-data-[disabled]:fill-grey-dark ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      ) : null}

      <div className={`overflow-hidden ${open ? "h-auto" : "h-0"}`}>
        {servicesType
          ?.filter((servicesType) => servicesType.is_active <= 0)
          .map((serviceType, key) => (
            <Tabs.Trigger
              key={key}
              value={serviceType.id.toString()}
              className="overflow-hidden group w-full"
              onClick={(e) => scrollToAccordion(e.currentTarget)}
            >
              <TypeServicesItem
                className="border-t-[1px]"
                serviceType={serviceType}
              />
            </Tabs.Trigger>
          ))}
      </div>
    </>
  );
};

export interface TypeServicesItemProps extends TailwindProps {
  serviceType: ServicesTypeProps;
}

export const TypeServicesItem = ({
  className,
  serviceType,
}: TypeServicesItemProps) => {
  return (
    <div
      className={
        "flex items-center justify-between p-2.5 border-grey-blue group-data-[disabled]:text-grey-dark group-data-[state=active]:bg-grey-blue " +
        className
      }
    >
      <div className="flex items-center w-[90%]">
        <AddNotes className="fill-black w-5 h-5 min-w-[20px] min-h-[20px] group-data-[disabled]:fill-grey-dark" />
        <p className="text-sm font-medium truncate mx-1 group-data-[disabled]:no-underline group-hover:underline">
          {serviceType.description}
        </p>
      </div>

      <TagLabel className="uppercase group-data-[state=active]:bg-white">
        {serviceType.is_active > 0
          ? LABELS.SERVICES.attivo
          : LABELS.SERVICES.non_attivo}
      </TagLabel>
    </div>
  );
};
