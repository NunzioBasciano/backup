import {
  Checkbox,
  ContentListing,
  DialogClientDetailsFetch,
  EditDropdown,
  ErrorAlert,
  ItemListing,
  RowListing,
  SuccessAlert,
  TabListing,
  TabsProps,
  TagLabel,
} from "@/components";
import {
  ICON,
  LABELS,
  SERVICES_ORDERS,
  SERVICES_ORDERSBY_ARRAY,
  SERVICES_TABS,
  client_deleted,
} from "@/constants";
import { getUserCompanyMeta, toEuroString, toStandardDate } from "@/helpers";
import {
  UseDeleteService,
  UseExportAllServices,
  UseExportServices,
  UseFetchServices,
} from "@/hooks";
import { TailwindProps, UserMetaProps, UsersProps } from "@/types";
import { Session } from "next-auth";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";
import { EditButton } from "../atoms/editButton";

export interface ListServicesProps extends TailwindProps {
  session?: Session;
  userData?: UsersProps;
  userMeta: UserMetaProps[];
  isLoading?: boolean;
}

export const ServicesListing = ({
  className,
  session,
  userData,
  userMeta,
  isLoading,
}: ListServicesProps) => {
  const loop = [...Array(2)];

  const userCompany = getUserCompanyMeta(userData?.companies, userMeta);

  const [searchText, setSearchText] = useState("");

  const [csv, setCsv] = useState(false);
  const [xls, setXls] = useState(false);
  const [handleExp, setHandleExp] = useState(false);

  const [selectedServices, setSelectedServices] = useState<number[]>([]);

  useEffect(() => {
    window.addEventListener("search:change", (e: any) => {
      setSearchText(e.detail);
    });
    window.addEventListener("exp:doc", (e: any) => {
      expDoc(e.detail.csv, e.detail.xls);
    });

    return () => {
      window.removeEventListener("search:change", (e: any) => {
        setSearchText(e.detail);
      });
      window.removeEventListener("exp:doc", (e: any) => {
        expDoc(e.detail.csv, e.detail.xls);
      });
    };
  });

  const expDoc = (csv: boolean, xls: boolean) => {
    setCsv(csv);
    setXls(xls);
    setHandleExp(!handleExp);
  };

  const handleCheck = (id: number, checked: boolean) => {
    var updatedList = [...selectedServices];
    if (checked) {
      updatedList = [...selectedServices, id];
    } else {
      updatedList.splice(selectedServices.indexOf(id), 1);
    }
    setSelectedServices(updatedList);
  };

  const findSelected = () => {
    return (
      invoicedServices?.data.find((item) => item.id === selectedServices[0]) ??
      uninvoicedServices?.data.find((item) => item.id === selectedServices[0])
    );
  };

  const tabParams = useSearchParams()?.get("tab");

  const [currentTab, setCurrentTab] = useState(
    tabParams ?? SERVICES_TABS.INVOICED.value
  );

  const [invoicedPage, setInvoicedPage] = useState(1);
  const [uninvoicedPage, setUninvoicedPage] = useState(1);
  const [invoicedOrderBy, setInvoicedOrderBy] = useState(
    SERVICES_ORDERS.DATA.orderby
  );
  const [uninvoicedOrderBy, setUninvoicedOrderBy] = useState(
    SERVICES_ORDERS.DATA.orderby
  );
  const [invoicedOrder, setInvoicedOrder] = useState(
    SERVICES_ORDERS.DATA.defaultOrder
  );
  const [uninvoicedOrder, setUninvoicedOrder] = useState(
    SERVICES_ORDERS.DATA.defaultOrder
  );

  const {
    data: invoicedServices,
    isFetching: invoicedFetching,
    refetch: refetchInvoiced,
  } = UseFetchServices({
    mode: SERVICES_TABS.INVOICED.value,
    page: invoicedPage,
    orderby: invoicedOrderBy,
    order: invoicedOrder,
    search: searchText,
    session: session,
  });
  const {
    data: uninvoicedServices,
    isFetching: uninvoicedFetching,
    refetch: refetchUninvoiced,
  } = UseFetchServices({
    mode: SERVICES_TABS.UNINVOICED.value,
    page: uninvoicedPage,
    orderby: uninvoicedOrderBy,
    order: uninvoicedOrder,
    search: searchText,
    session: session,
  });

  const [tabs, setTabs] = useState<TabsProps[]>();

  useEffect(() => {
    setInvoicedPage(1);
    setUninvoicedPage(1);
    setCurrentTab(tabParams ?? SERVICES_TABS.INVOICED.value);
    setInvoicedOrderBy(SERVICES_ORDERS.DATA.orderby);
    setUninvoicedOrderBy(SERVICES_ORDERS.DATA.orderby);
    setInvoicedOrder(SERVICES_ORDERS.DATA.defaultOrder);
    setUninvoicedOrder(SERVICES_ORDERS.DATA.defaultOrder);
  }, [session]);

  useEffect(() => {
    setTabs([
      {
        ...SERVICES_TABS.INVOICED,
        total: invoicedServices ? invoicedServices?.total ?? 0 : undefined,
        ordersBy: SERVICES_ORDERSBY_ARRAY,
        currentOrderBy: invoicedOrderBy,
        setCurrentOrder: (value: string, order: string) => {
          setInvoicedOrderBy(value);
          setInvoicedOrder(order);
          setInvoicedPage(1);
        },
      },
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
  }, [
    invoicedOrderBy,
    invoicedOrder,
    invoicedServices,
    uninvoicedOrderBy,
    uninvoicedOrder,
    uninvoicedServices,
  ]);

  useUpdateEffect(() => {
    if (selectedServices.length > 0) {
      csv
        ? UseExportServices(
            {
              mode: currentTab,
              page: currentTab === "invoiced" ? invoicedPage : uninvoicedPage,
              orderby:
                currentTab === "invoiced" ? invoicedOrderBy : uninvoicedOrderBy,
              order:
                currentTab === "invoiced" ? invoicedOrder : uninvoicedOrder,
              search: searchText,
              exp: "csv",
              ids: selectedServices,
            },
            selectedServices.length
          )
        : null;
      xls
        ? UseExportServices(
            {
              mode: currentTab,
              page: currentTab === "invoiced" ? invoicedPage : uninvoicedPage,
              orderby:
                currentTab === "invoiced" ? invoicedOrderBy : uninvoicedOrderBy,
              order:
                currentTab === "invoiced" ? invoicedOrder : uninvoicedOrder,
              search: searchText,
              exp: "xls",
              ids: selectedServices,
            },
            selectedServices.length
          )
        : null;
    } else {
      csv
        ? UseExportAllServices(
            {
              mode: currentTab,
              page: currentTab === "invoiced" ? invoicedPage : uninvoicedPage,
              orderby:
                currentTab === "invoiced" ? invoicedOrderBy : uninvoicedOrderBy,
              order:
                currentTab === "invoiced" ? invoicedOrder : uninvoicedOrder,
              search: searchText,
              exp: "csv",
            },
            (currentTab === "invoiced"
              ? invoicedServices?.total
              : uninvoicedServices?.total) ?? 0
          )
        : null;
      xls
        ? UseExportAllServices(
            {
              mode: currentTab,
              page: currentTab === "invoiced" ? invoicedPage : uninvoicedPage,
              orderby:
                currentTab === "invoiced" ? invoicedOrderBy : uninvoicedOrderBy,
              order:
                currentTab === "invoiced" ? invoicedOrder : uninvoicedOrder,
              search: searchText,
              exp: "xls",
            },
            (currentTab === "invoiced"
              ? invoicedServices?.total
              : uninvoicedServices?.total) ?? 0
          )
        : null;
    }
  }, [handleExp]);

  const {
    deleteService,
    isSuccess: deleteSuccess,
    isError: deleteError,
  } = UseDeleteService();

  useUpdateEffect(() => {
    if (deleteSuccess) {
      refetchInvoiced();
      refetchUninvoiced();

      toast.success(<SuccessAlert />);
    }
  }, [deleteSuccess]);

  useUpdateEffect(() => {
    if (deleteError) {
      toast.error(<ErrorAlert />);
    }
  }, [deleteError]);

  return tabs ? (
    <>
      <TabListing
        tabs={tabs}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        session={session}
        className={className}
        sticky
        setChecked={(value: boolean) => {
          currentTab === SERVICES_TABS.INVOICED.value
            ? setSelectedServices(
                value
                  ? invoicedServices?.data.map((item) => {
                      return item.id;
                    }) ?? []
                  : []
              )
            : setSelectedServices(
                value
                  ? uninvoicedServices?.data.map((item) => {
                      return item.id;
                    }) ?? []
                  : []
              );
        }}
      >
        <ContentListing
          value={SERVICES_TABS.INVOICED.value}
          totalPage={invoicedServices?.last_page}
          currentPage={invoicedPage}
          setCurrentPage={setInvoicedPage}
          isFetching={!invoicedServices || invoicedFetching || isLoading}
        >
          {invoicedServices && !invoicedFetching && !isLoading ? (
            invoicedServices?.data.map((service, key) => (
              <RowListing
                key={key}
                isChecking
                className={`${
                  selectedServices.find((item) => item === service.id)
                    ? "bg-white"
                    : ""
                }`}
              >
                <Checkbox
                  id={"check" + service.id}
                  className="absolute left-2"
                  checked={
                    selectedServices.find((item) => item === service.id)
                      ? true
                      : false
                  }
                  onCheckedChange={(value) => handleCheck(service.id, value)}
                />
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
                >
                  {service.client.name !== client_deleted ? (
                    <DialogClientDetailsFetch
                      clientId={service.client.id.toString()}
                    >
                      <span className="hover:underline">
                        {service.client.name}
                      </span>
                    </DialogClientDetailsFetch>
                  ) : (
                    <span>{service.client.name}</span>
                  )}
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
                {userData?.user_type === 1 || userCompany?.level === 1 ? (
                  <EditDropdown
                    className="absolute right-2"
                    text={
                      <>
                        {LABELS.delete_service}{" "}
                        <span className="font-medium">
                          {service.type_service.name}
                        </span>
                        ?
                      </>
                    }
                    updateUrl={`/services/${service.id}/edit`}
                    deleteItem={() => deleteService(service.id)}
                  />
                ) : (
                  <EditButton href={`/services/${service.id}/edit`} />
                )}
              </RowListing>
            ))
          ) : (
            <div className="w-full animate-pulse">
              {loop.map((value, key) => (
                <div
                  key={key}
                  className="my-3 h-[41px] w-full bg-grey-blue rounded"
                ></div>
              ))}
            </div>
          )}
        </ContentListing>

        <ContentListing
          value={SERVICES_TABS.UNINVOICED.value}
          totalPage={uninvoicedServices?.last_page}
          currentPage={uninvoicedPage}
          setCurrentPage={setUninvoicedPage}
          isFetching={!uninvoicedServices || uninvoicedFetching || isLoading}
        >
          {uninvoicedServices && !uninvoicedFetching && !isLoading ? (
            uninvoicedServices?.data.map((service, key) => (
              <RowListing
                key={key}
                isChecking
                className={`${
                  selectedServices.find((item) => item === service.id)
                    ? "bg-white"
                    : ""
                }`}
              >
                <Checkbox
                  id={"check" + service.id}
                  className="absolute left-2"
                  checked={
                    selectedServices.find((item) => item === service.id)
                      ? true
                      : false
                  }
                  onCheckedChange={(value) => handleCheck(service.id, value)}
                />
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
                  {service.client.name !== client_deleted ? (
                    <DialogClientDetailsFetch
                      clientId={service.client.id.toString()}
                    >
                      <span className="hover:underline">
                        {service.client.name}
                      </span>
                    </DialogClientDetailsFetch>
                  ) : (
                    <span>{service.client.name}</span>
                  )}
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
                {userData?.user_type === 1 || userCompany?.level === 1 ? (
                  <EditDropdown
                    className="absolute right-2"
                    text={
                      <>
                        {LABELS.delete_service}{" "}
                        <span className="font-medium">
                          {service.type_service.name}
                        </span>
                        ?
                      </>
                    }
                    updateUrl={`/services/${service.id}/edit`}
                    deleteItem={() => deleteService(service.id)}
                  />
                ) : (
                  <EditButton href={`/services/${service.id}/edit`} />
                )}
              </RowListing>
            ))
          ) : (
            <div className="w-full animate-pulse">
              {loop.map((value, key) => (
                <div
                  key={key}
                  className="my-3 h-[41px] w-full bg-grey-blue rounded"
                ></div>
              ))}
            </div>
          )}
        </ContentListing>
      </TabListing>
    </>
  ) : null;
};
