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
  INVOICES_ORDERS,
  INVOICES_ORDERSBY_ARRAY,
  INVOICES_TABS,
  LABELS,
  UNINVOICES_ORDERS,
  UNINVOICES_ORDERSBY_ARRAY,
} from "@/constants";
import {
  findDomains,
  getUserCompanyMeta,
  toEuroString,
  toStandardDate,
} from "@/helpers";
import {
  UseDeleteInvoice,
  UseExportAllInvoicesCsv,
  UseExportInvoice,
  UseExportInvoiceZip,
  UseExportInvoicesCsv,
  UseFetchDomains,
  UseFetchInvoices,
} from "@/hooks";
import { TailwindProps, UserMetaProps, UsersProps } from "@/types";
import { Session } from "next-auth";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";
import { EditButton } from "../atoms/editButton";

export interface ListInvoicesProps extends TailwindProps {
  session?: Session;
  userData?: UsersProps;
  userMeta: UserMetaProps[];
  isLoading?: boolean;
}

export const InvoicesListing = ({
  className,
  session,
  userData,
  userMeta,
  isLoading,
}: ListInvoicesProps) => {
  const loop = [...Array(2)];

  const userCompany = getUserCompanyMeta(userData?.companies, userMeta);

  const route = useRouter();

  const searchParams = useSearchParams();
  const searchValue = searchParams?.get("tab");

  const [searchText, setSearchText] = useState("");
  const [pdf, setPdf] = useState(false);
  const [xml, setXml] = useState(false);
  const [csv, setCsv] = useState(false);
  const [handleExp, setHandleExp] = useState(false);
  const [selectedInvoices, setSelectedInvoices] = useState<number[]>([]);

  useEffect(() => {
    window.addEventListener("search:change", (e: any) => {
      setSearchText(e.detail);
    });
    window.addEventListener("exp:invoices", (e: any) => {
      expInvoice(e.detail.pdf, e.detail.xml, e.detail.csv);
    });

    return () => {
      window.removeEventListener("search:change", (e: any) => {
        setSearchText(e.detail);
      });
      window.removeEventListener("exp:invoices", (e: any) => {
        expInvoice(e.detail.pdf, e.detail.xml, e.detail.csv);
      });
    };
  });

  const expInvoice = (pdf: boolean, xml: boolean, csv: boolean) => {
    setPdf(pdf);
    setXml(xml);
    setCsv(csv);
    setHandleExp(!handleExp);
  };

  const handleCheck = (id: number, checked: boolean) => {
    var updatedList = [...selectedInvoices];
    if (checked) {
      updatedList = [...selectedInvoices, id];
    } else {
      updatedList.splice(selectedInvoices.indexOf(id), 1);
    }
    setSelectedInvoices(updatedList);
  };

  const [currentTab, setCurrentTab] = useState(
    searchValue === "1"
      ? INVOICES_TABS.UNINVOICED.value
      : INVOICES_TABS.INVOICED.value
  );

  const [paidPage, setPaidPage] = useState(1);
  const [unpaidPage, setUnpaidPage] = useState(1);
  const [creditNotePage, setCreditNotePage] = useState(1);

  const [paidOrderBy, setPaidOrderBy] = useState(
    INVOICES_ORDERS.NUMERO.orderby
  );
  const [unpaidOrderBy, setUnpaidOrderBy] = useState(
    UNINVOICES_ORDERS.NUMERO.orderby
  );
  const [creditNoteOrderBy, setCreditNoteOrderBy] = useState(
    UNINVOICES_ORDERS.NUMERO.orderby
  );
  const [paidOrder, setPaidOrder] = useState(
    INVOICES_ORDERS.NUMERO.defaultOrder
  );
  const [unpaidOrder, setUnpaidOrder] = useState(
    UNINVOICES_ORDERS.NUMERO.defaultOrder
  );
  const [creditNoteOrder, setCreditNoteOrder] = useState(
    UNINVOICES_ORDERS.NUMERO.defaultOrder
  );

  const {
    data: paidInvoices,
    isFetching: paidFetching,
    refetch: paidRefetch,
  } = UseFetchInvoices({
    paid: true,
    page: paidPage,
    orderby: paidOrderBy,
    order: paidOrder,
    search: searchText,
    session: session,
    invoicesOnly: true,
  });
  
  const {
    data: unpaidInvoices,
    isFetching: unpaidFetching,
    refetch: unpaidRefetch,
  } = UseFetchInvoices({
    paid: false,
    page: unpaidPage,
    orderby: unpaidOrderBy,
    order: unpaidOrder,
    search: searchText,
    session: session,
    invoicesOnly: true,
  });


  const {
    data: creditNoteInvoices,
    isFetching: creditNoteFetching,
    refetch: creditNoteRefetch,
  } = UseFetchInvoices({
    page: creditNotePage,
    orderby: creditNoteOrderBy,
    order: creditNoteOrder,
    search: searchText,
    session: session,
    invoiceType: 4,
  });

  const { data: dom_invoice_type_array } = UseFetchDomains("invoice_type");

  const [tabs, setTabs] = useState<TabsProps[]>();

  const findInvoiceSelected = () => {
    return (
      paidInvoices?.data.find((item) => item.id === selectedInvoices[0]) ??
      unpaidInvoices?.data.find((item) => item.id === selectedInvoices[0]) ??
      creditNoteInvoices?.data.find((item) => item.id === selectedInvoices[0]) 
    );
  };

  useUpdateEffect(() => {
    if (selectedInvoices.length > 0) {
      if (selectedInvoices.length > 1) {
        pdf ? UseExportInvoiceZip(selectedInvoices, "pdf") : null;
        xml ? UseExportInvoiceZip(selectedInvoices, "xml") : null;
      } else {
        pdf
          ? UseExportInvoice({
              invoiceId: selectedInvoices[0],
              company: getUserCompanyMeta(
                session?.user.user_data.user_companies,
                session?.user.user_data.user_meta
              )?.name,
              invoiceDate: findInvoiceSelected()?.date,
              invoiceNumber: findInvoiceSelected()?.numero,
              mode: "pdf",
            })
          : null;
        xml
          ? UseExportInvoice({
              invoiceId: selectedInvoices[0],
              company: getUserCompanyMeta(
                session?.user.user_data.user_companies,
                session?.user.user_data.user_meta
              )?.name,
              invoiceDate: findInvoiceSelected()?.date,
              invoiceNumber: findInvoiceSelected()?.numero,
              mode: "xml",
            })
          : null;
      }
      csv
        ? UseExportInvoicesCsv(
            {
              paid: currentTab === "paid" ? true : false,
              page: paidPage,
              orderby: paidOrderBy,
              order: paidOrder,
              search: searchText,
              ids: selectedInvoices,
              exp: "csv",
            },
            selectedInvoices.length
          )
        : null;
    } else {
      csv
        ? UseExportAllInvoicesCsv(
            {
              paid: currentTab === "paid" ? true : false,
              page: paidPage,
              orderby: paidOrderBy,
              order: paidOrder,
              search: searchText,
              ids: selectedInvoices,
              exp: "csv",
            },
            currentTab === "paid" ? paidInvoices?.total ?? 0 :
              currentTab === "unpaid" ? unpaidInvoices?.total ?? 0 :
                creditNoteInvoices?.total ?? 0
          )
        : null;
    }
  }, [handleExp]);

  useEffect(() => {
    setSelectedInvoices([]);
    setPaidPage(1);
    setUnpaidPage(1);
    setCreditNotePage(1);
    setCurrentTab(
      searchValue === "1"
        ? INVOICES_TABS.UNINVOICED.value
        : INVOICES_TABS.INVOICED.value
    );
    setPaidOrderBy(INVOICES_ORDERS.NUMERO.orderby);
    setUnpaidOrderBy(UNINVOICES_ORDERS.NUMERO.orderby);
    setCreditNoteOrderBy(INVOICES_ORDERS.NUMERO.orderby);
    setPaidOrder(INVOICES_ORDERS.NUMERO.defaultOrder);
    setUnpaidOrder(UNINVOICES_ORDERS.NUMERO.defaultOrder);
    setCreditNoteOrder(INVOICES_ORDERS.NUMERO.defaultOrder);
  }, [session]);

  useEffect(() => {
    setTabs([
      {
        ...INVOICES_TABS.INVOICED,
        total: paidInvoices ? paidInvoices?.total ?? 0 : undefined,
        ordersBy: INVOICES_ORDERSBY_ARRAY,
        currentOrderBy: paidOrderBy,
        setCurrentOrder: (value: string, order: string) => {
          setPaidOrderBy(value);
          setPaidOrder(order);
          setPaidPage(1);
        },
      },
      {
        ...INVOICES_TABS.UNINVOICED,
        total: unpaidInvoices ? unpaidInvoices?.total ?? 0 : undefined,
        ordersBy: UNINVOICES_ORDERSBY_ARRAY,
        currentOrderBy: unpaidOrderBy,
        setCurrentOrder: (value: string, order: string) => {
          setUnpaidOrderBy(value);
          setUnpaidOrder(order);
          setUnpaidPage(1);
        },
      },
      {
        ...INVOICES_TABS.CREDIT_NOTE,
        total: creditNoteInvoices ? creditNoteInvoices?.total ?? 0 : undefined,
        ordersBy: INVOICES_ORDERSBY_ARRAY,
        currentOrderBy: creditNoteOrderBy,
        setCurrentOrder: (value: string, order: string) => {
          setCreditNoteOrderBy(value);
          setCreditNoteOrder(order);
          setCreditNotePage(1);
        },
      },
    ]);
  }, [
    paidOrderBy,
    paidOrder,
    paidInvoices,
    unpaidOrderBy,
    unpaidOrder,
    unpaidInvoices,
    creditNoteOrderBy,
    creditNoteOrder,
    creditNoteInvoices
  ]);

  const {
    deleteInvoice,
    isSuccess: deleteSuccess,
    isError: deleteError,
  } = UseDeleteInvoice();

  useUpdateEffect(() => {
    if (deleteSuccess) {
      paidRefetch();
      unpaidRefetch();
      creditNoteRefetch();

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
        className={className}
        sticky
        setChecked={(value: boolean) => {
          currentTab === INVOICES_TABS.INVOICED.value
            ? setSelectedInvoices(
                value
                  ? paidInvoices?.data.map((item) => {
                      return item.id;
                    }) ?? []
                  : []
              )
            :  currentTab === INVOICES_TABS.UNINVOICED.value 
            ? setSelectedInvoices(
                value
                  ? unpaidInvoices?.data.map((item) => {
                      return item.id;
                    }) ?? []
                  : []
              )
            : setSelectedInvoices(
              value
                ? creditNoteInvoices?.data.map((item) => {
                    return item.id;
                  }) ?? []
                : []
            )
        }}
      >
        <ContentListing
          value={INVOICES_TABS.INVOICED.value}
          totalPage={paidInvoices?.last_page}
          currentPage={paidPage}
          setCurrentPage={setPaidPage}
          isFetching={!paidInvoices || paidFetching || isLoading}
        >
          {paidInvoices && !paidFetching && !isLoading ? (
            paidInvoices?.data.map((invoice, key) => (
              <div
                key={key}
                tabIndex={0}
                className="hover:cursor-pointer"
                onClick={(e) => {
                  if (
                    !document
                      .getElementById(`client-detail-${key}`)
                      ?.contains(e.target as any) &&
                    e.target !==
                      document.getElementById(
                        `client-overlay-${invoice.id_client}`
                      )
                  ) {
                    route.push(`/invoices/${invoice.id}/viewer`);
                  } else {
                    e.preventDefault();
                  }
                }}
              >
                <RowListing
                  isChecking
                  isLink
                  className={`${
                    selectedInvoices.find((item) => item === invoice.id)
                      ? "bg-white"
                      : ""
                  }`}
                >
                  <Checkbox
                    id={"check" + invoice.id}
                    className="absolute left-2"
                    checked={
                      selectedInvoices.find((item) => item === invoice.id)
                        ? true
                        : false
                    }
                    onCheckedChange={(value) => handleCheck(invoice.id, value)}
                  />
                  <ItemListing
                    columnValue={INVOICES_ORDERS.DATA.column_value}
                    truncate
                    className="uppercase text-xs"
                  >
                    {toStandardDate(invoice.date, true)}
                  </ItemListing>
                  <ItemListing
                    className="relative w-fit"
                    columnValue={INVOICES_ORDERS.NUMERO.column_value}
                  >
                    {invoice.annullato ? 
                      <div className="absolute -right-4 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-red"></div>
                    : null}
                    {invoice.numero}
                    {invoice.numerazione}
                  </ItemListing>
                  <ItemListing columnValue={INVOICES_ORDERS.TYPE.column_value}>
                    <TagLabel border className="bg-white uppercase">
                      {findDomains(
                        invoice.dom_invoice_type_id,
                        dom_invoice_type_array
                      )}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.CLIENT.column_value}
                    truncate
                    className="font-semibold"
                  >
                    <DialogClientDetailsFetch
                      id={`client-detail-${key}`}
                      clientId={invoice.id_client.toString()}
                      invoice={invoice}
                    >
                      <span className="hover:underline">
                        {invoice.client_ragione_sociale}
                      </span>
                    </DialogClientDetailsFetch>
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.IMPORTO.column_value}
                    truncate
                  >
                    {toEuroString(invoice.totale)}
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.METHOD.column_value}
                  >
                    <TagLabel border className="bg-white uppercase">
                      {invoice.payment_method}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.STATUS.column_value}
                  >
                    <TagLabel border className="bg-white uppercase">
                      {invoice.invoice_status}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.PAYMENT_DATA.column_value}
                    truncate
                    className="uppercase text-xs"
                  >
                    {toStandardDate(invoice.datepaid, true)}
                  </ItemListing>
                  {userData?.user_type === 1 || userCompany?.level === 1 ? (
                    <EditDropdown
                      className="absolute right-2"
                      text={
                        <>
                          {LABELS.delete_invoice}{" "}
                          <span className="font-medium">{invoice.numero}{invoice.numerazione}</span>?
                        </>
                      }
                      updateUrl={`/invoices/${invoice.id}/edit`}
                      creditNoteUrl={invoice.annullato ? undefined : `/invoices/${invoice.id}/credit-note`}
                      deleteItem={() => deleteInvoice(invoice.id)}
                    />
                  ) : (
                    <EditButton href={`/invoices/${invoice.id}/edit`} />
                  )}
                </RowListing>
              </div>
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
          value={INVOICES_TABS.UNINVOICED.value}
          totalPage={unpaidInvoices?.last_page}
          currentPage={unpaidPage}
          setCurrentPage={setUnpaidPage}
          isFetching={!unpaidInvoices || unpaidFetching || isLoading}
        >
          {unpaidInvoices && !unpaidFetching && !isLoading ? (
            unpaidInvoices?.data.map((uninvoice, key) => (
              <div
                key={key}
                tabIndex={0}
                className="hover:cursor-pointer"
                onClick={(e) => {
                  if (
                    !document
                      .getElementById(`client-detail-${key}`)
                      ?.contains(e.target as any) &&
                    e.target !==
                      document.getElementById(
                        `client-overlay-${uninvoice.id_client}`
                      )
                  ) {
                    route.push(`/invoices/${uninvoice.id}/viewer`);
                  } else {
                    e.preventDefault();
                  }
                }}
              >
                <RowListing
                  isChecking
                  isLink
                  className={`${
                    selectedInvoices.find((item) => item === uninvoice.id)
                      ? "bg-white"
                      : ""
                  }`}
                >
                  <Checkbox
                    id={"check" + uninvoice.id}
                    className="absolute left-2"
                    checked={
                      selectedInvoices.find((item) => item === uninvoice.id)
                        ? true
                        : false
                    }
                    onCheckedChange={(value) =>
                      handleCheck(uninvoice.id, value)
                    }
                  />
                  <ItemListing
                    columnValue={UNINVOICES_ORDERS.DATA.column_value}
                    truncate
                    className="uppercase text-xs"
                  >
                    {toStandardDate(uninvoice.date, true)}
                  </ItemListing>
                  <ItemListing
                    className="relative w-fit"
                    columnValue={UNINVOICES_ORDERS.NUMERO.column_value}                    
                  >
                    {uninvoice.annullato ? 
                      <div className="absolute -right-4 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-red"></div>
                    : null}
                    {uninvoice.numero}
                    {uninvoice.numerazione}
                  </ItemListing>
                  <ItemListing columnValue={UNINVOICES_ORDERS.TYPE.column_value}>
                    <TagLabel border className="bg-white uppercase">
                      {findDomains(
                        uninvoice.dom_invoice_type_id,
                        dom_invoice_type_array
                      )}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={UNINVOICES_ORDERS.CLIENT.column_value}
                    truncate
                    className="font-semibold"
                  >
                    <DialogClientDetailsFetch
                      id={`client-detail-${key}`}
                      clientId={uninvoice.id_client.toString()}
                      invoice={uninvoice}
                    >
                      <span className="hover:underline">
                        {uninvoice.client_ragione_sociale}
                      </span>
                    </DialogClientDetailsFetch>
                  </ItemListing>
                  <ItemListing
                    columnValue={UNINVOICES_ORDERS.ACCONTO.column_value}
                    truncate
                  >
                    {toEuroString(uninvoice.deposit ?? "")}
                  </ItemListing>
                  <ItemListing
                    columnValue={UNINVOICES_ORDERS.IMPORTO.column_value}
                    truncate
                  >
                    {toEuroString(uninvoice.totale)}
                  </ItemListing>
                  <ItemListing
                    columnValue={UNINVOICES_ORDERS.METHOD.column_value}
                  >
                    <TagLabel border className="bg-white uppercase">
                      {uninvoice.payment_method}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={UNINVOICES_ORDERS.STATUS.column_value}
                  >
                    <TagLabel border className="bg-white uppercase">
                      {uninvoice.invoice_status}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={UNINVOICES_ORDERS.PAYMENT_DATA.column_value}
                    truncate
                    className="uppercase text-xs"
                  >
                    {toStandardDate(uninvoice.datepaid, true)}
                  </ItemListing>
                  {userData?.user_type === 1 || userCompany?.level === 1 ? (
                    <EditDropdown
                      className="absolute right-2"
                      text={
                        <>
                          {LABELS.delete_invoice}{" "}
                          <span className="font-medium">
                            {uninvoice.numero}{uninvoice.numerazione}
                          </span>
                          ?
                        </>
                      }
                      updateUrl={`/invoices/${uninvoice.id}/edit`}
                      deleteItem={() => deleteInvoice(uninvoice.id)}
                      creditNoteUrl={uninvoice.annullato ? undefined : `/invoices/${uninvoice.id}/credit-note`}
                    />
                  ) : (
                    <EditButton href={`/invoices/${uninvoice.id}/edit`} />
                  )}
                </RowListing>
              </div>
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
          value={INVOICES_TABS.CREDIT_NOTE.value}
          totalPage={creditNoteInvoices?.last_page}
          currentPage={creditNotePage}
          setCurrentPage={setCreditNotePage}
          isFetching={!creditNoteInvoices || creditNoteFetching || isLoading}
        >
          {creditNoteInvoices && !creditNoteFetching && !isLoading ? (
            creditNoteInvoices?.data.map((invoice, key) => (
              <div
                key={key}
                tabIndex={0}
                className="hover:cursor-pointer"
                onClick={(e) => {
                  if (
                    !document
                      .getElementById(`client-detail-${key}`)
                      ?.contains(e.target as any) &&
                    e.target !==
                      document.getElementById(
                        `client-overlay-${invoice.id_client}`
                      )
                  ) {
                    route.push(`/invoices/${invoice.id}/viewer`);
                  } else {
                    e.preventDefault();
                  }
                }}
              >
                <RowListing
                  isChecking
                  isLink
                  className={`${
                    selectedInvoices.find((item) => item === invoice.id)
                      ? "bg-white"
                      : ""
                  }`}
                >
                  <Checkbox
                    id={"check" + invoice.id}
                    className="absolute left-2"
                    checked={
                      selectedInvoices.find((item) => item === invoice.id)
                        ? true
                        : false
                    }
                    onCheckedChange={(value) => handleCheck(invoice.id, value)}
                  />
                  <ItemListing
                    columnValue={INVOICES_ORDERS.DATA.column_value}
                    truncate
                    className="uppercase text-xs"
                  >
                    {toStandardDate(invoice.date, true)}
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.NUMERO.column_value}
                    truncate
                  >
                    {invoice.numero}
                    {invoice.numerazione}
                  </ItemListing>
                  <ItemListing columnValue={INVOICES_ORDERS.TYPE.column_value}>
                    <TagLabel border className="bg-white uppercase">
                      {findDomains(
                        invoice.dom_invoice_type_id,
                        dom_invoice_type_array
                      )}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.CLIENT.column_value}
                    truncate
                    className="font-semibold"
                  >
                    <DialogClientDetailsFetch
                      id={`client-detail-${key}`}
                      clientId={invoice.id_client.toString()}
                      invoice={invoice}
                    >
                      <span className="hover:underline">
                        {invoice.client_ragione_sociale}
                      </span>
                    </DialogClientDetailsFetch>
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.IMPORTO.column_value}
                    truncate
                  >
                    {toEuroString(invoice.totale)}
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.METHOD.column_value}
                  >
                    <TagLabel border className="bg-white uppercase">
                      {invoice.payment_method}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.STATUS.column_value}
                  >
                    <TagLabel border className="bg-white uppercase">
                      {invoice.invoice_status}
                    </TagLabel>
                  </ItemListing>
                  <ItemListing
                    columnValue={INVOICES_ORDERS.PAYMENT_DATA.column_value}
                    truncate
                    className="uppercase text-xs"
                  >
                    {toStandardDate(invoice.datepaid, true)}
                  </ItemListing>
                  {userData?.user_type === 1 || userCompany?.level === 1 ? (
                    <EditDropdown
                      className="absolute right-2"
                      text={
                        <>
                          {LABELS.delete_invoice}{" "}
                          <span className="font-medium">{invoice.numero}{invoice.numerazione}</span>?
                        </>
                      }
                      updateUrl={`/invoices/${invoice.id}/credit-note/edit`}
                      deleteItem={() => deleteInvoice(invoice.id)}
                    />
                  ) : (
                    <EditButton href={`/invoices/${invoice.id}/credit-note/edit`} />
                  )}
                </RowListing>
              </div>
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
