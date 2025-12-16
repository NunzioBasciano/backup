import {
  ContentListing,
  DialogPortal,
  ItemListing,
  RowListing,
  TabListing,
  TabsProps,
  TagLabel,
  UpdateInvoiceServiceProps,
} from "@/components";
import {
  ICON,
  LABELS,
  SERVICES_ORDERS,
  SERVICES_ORDERSBY_ARRAY,
  SERVICES_TABS,
} from "@/constants";
import { toEuroString, toStandardDate } from "@/helpers";
import { UseFetchServices, UseUpdateInvoicesServicesProps } from "@/hooks";
import { TailwindProps, WithChildren } from "@/types";
import * as Dialog from "@radix-ui/react-dialog";
import { Session } from "next-auth";
import { useEffect, useState } from "react";

export interface DialogListServicesProps extends TailwindProps, WithChildren {
  session?: Session;
  id_client?: number;
  index?: number;
  selectedServices?: UseUpdateInvoicesServicesProps[];
  currentService?: UpdateInvoiceServiceProps;
  setService?: (service: UpdateInvoiceServiceProps) => void;
  setFormState?: (
    id: number,
    rag_soc: string,
    type: number,
    service?: UseUpdateInvoicesServicesProps
  ) => void;
}

export const DialogListServices = ({
  className,
  children,
  session,
  id_client,
  index,
  selectedServices,
  currentService,
  setService,
  setFormState,
}: DialogListServicesProps) => {
  const loop = [...Array(2)];

  const [currentTab, setCurrentTab] = useState(SERVICES_TABS.UNINVOICED.value);

  const [uninvoicedPage, setUninvoicedPage] = useState(1);
  const [uninvoicedOrderBy, setUninvoicedOrderBy] = useState(
    SERVICES_ORDERS.DATA.orderby
  );
  const [uninvoicedOrder, setUninvoicedOrder] = useState(
    SERVICES_ORDERS.DATA.defaultOrder
  );

  const { data: uninvoicedServices, isFetching: uninvoicedFetching } =
    UseFetchServices({
      mode: SERVICES_TABS.UNINVOICED.value,
      page: uninvoicedPage,
      orderby: uninvoicedOrderBy,
      order: uninvoicedOrder,
      id_client: id_client,
      session: session,
    });

  const [tabs, setTabs] = useState<TabsProps[]>();

  useEffect(() => {
    setTabs([
      {
        ...SERVICES_TABS.UNINVOICED,
        total: uninvoicedServices ? uninvoicedServices?.total ?? 0 : undefined,
        ordersBy: SERVICES_ORDERSBY_ARRAY,
        currentOrderBy: uninvoicedOrderBy,
        setCurrentOrder: (value: string, order: string) => {
          setUninvoicedOrderBy(value);
          setUninvoicedOrder(order);
          setUninvoicedPage(1);
        },
      },
    ]);
  }, [uninvoicedOrderBy, uninvoicedOrder, uninvoicedServices]);

  const isServiceAvaible = (id: number) => {
    return !selectedServices?.find((service) => service.service_id === id);
  };

  return tabs ? (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <DialogPortal
        heading
        title={LABELS.selez_servizio}
        className="h-[85vh] w-[90vw]"
      >
        {uninvoicedServices?.data && uninvoicedServices?.data.length <= 0 ? (
          <div className="h-[80%] flex items-center justify-center">
            <span className=" first-letter:uppercase text-base">
              {LABELS.no_services_for_client}
            </span>
          </div>
        ) : (
          <TabListing
            tabs={tabs}
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            background="white"
            sticky
            orderStyle="top-[68px]"
          >
            <ContentListing
              value={SERVICES_TABS.UNINVOICED.value}
              totalPage={uninvoicedServices?.last_page}
              currentPage={uninvoicedPage}
              setCurrentPage={setUninvoicedPage}
              isFetching={!uninvoicedServices || uninvoicedFetching}
            >
              {!uninvoicedFetching ? (
                uninvoicedServices?.data.map((service, key) =>
                  isServiceAvaible(service.id) ? (
                    <Dialog.Close key={key} asChild>
                      <button
                        className="hover:bg-grey-blue w-full"
                        onClick={() => {
                          currentService && setService
                            ? setService({
                                ...currentService,
                                service_id: service.id,
                                prezzo_unitario: service.importo,
                                descrizione: service.note,
                              })
                            : null;

                          setFormState
                            ? setFormState(
                                service.client.id,
                                service.client.name,
                                service.client.type,
                                {
                                  service_id: service.id,
                                  descrizione: service.note,
                                  quantita: 1,
                                  prezzo_unitario: service.importo,
                                  percentuale_iva: 0,
                                  totale_non_ivato: undefined,
                                  totale: undefined,
                                  dom_no_iva_type_id: undefined,
                                  esente_iva: 0,
                                }
                              )
                            : null;
                        }}
                      >
                        <RowListing>
                          <ItemListing
                            columnValue={SERVICES_ORDERS.DATA.column_value}
                            truncate
                            className="uppercase text-xs"
                          >
                            {toStandardDate(service.date, true)}
                          </ItemListing>
                          <ItemListing
                            columnValue={SERVICES_ORDERS.SERVICE.column_value}
                            truncate
                            icon={ICON.add_notes}
                            className="font-semibold"
                          >
                            {service.type_service.name}
                          </ItemListing>
                          <ItemListing
                            columnValue={SERVICES_ORDERS.CLIENT.column_value}
                            truncate
                            isLink
                          >
                            {service.client.name}
                          </ItemListing>
                          <ItemListing
                            columnValue={SERVICES_ORDERS.IMPORTO.column_value}
                            truncate
                          >
                            {toEuroString(service.importo)}
                          </ItemListing>
                          <ItemListing
                            columnValue={SERVICES_ORDERS.OPERATOR.column_value}
                            truncate
                          >
                            <TagLabel className="uppercase">
                              {service.operator.name}
                            </TagLabel>
                          </ItemListing>
                        </RowListing>
                      </button>
                    </Dialog.Close>
                  ) : null
                )
              ) : (
                <div className="w-full animate-pulse">
                  {loop.map((value, key) => (
                    <div
                      key={key}
                      className="first:mt-1.5 my-3 h-[41px] w-full bg-grey-blue rounded"
                    ></div>
                  ))}
                </div>
              )}
            </ContentListing>
          </TabListing>
        )}
      </DialogPortal>
    </Dialog.Root>
  ) : null;
};
