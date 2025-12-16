"use client";

import { INVOICES_PER_PAGE, QUERY_KEYS } from "@/constants";
import axiosAuth from "@/lib/axiosAuth";
import {
  InvoiceFetchProps,
  InvoiceNextFetchProps,
  InvoicesListFetchProps,
} from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { Session } from "next-auth";
import { useEffect } from "react";

export const UseFetchInvoicesNext = (year: number, type: number, session?: Session) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<InvoiceNextFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.INVOICES_NEXT,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/invoices/next?year=${year}&invoice_type_id=${type}`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.INVOICES_NEXT, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export interface useFetchInvoicesProps {
  paid?: boolean;
  page: number;
  orderby?: string; // 'clients' | 'data' | 'numero' | 'importo' | 'datepaid' | ''
  order?: string; //'ASC' | 'DESC'
  ids?: number[];
  search?: string;
  exp?: string;
  invoiceType?: number;
  invoicesOnly?: boolean;
  session?: Session;
}

export const UseFetchInvoices = ({
  paid,
  page,
  orderby,
  order,
  search,
  invoiceType,
  invoicesOnly,
  session,
}: useFetchInvoicesProps) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<InvoicesListFetchProps, Error>
  >({
    queryKey: invoiceType === 4
      ? QUERY_KEYS.INVOICES_CREDIT_NOTE.concat(search)
      : paid ? QUERY_KEYS.INVOICES_PAID.concat(search)
      : QUERY_KEYS.INVOICES_UNPAID.concat(search),
    queryFn: async () => {
      return await axiosAuth.get(
        `${
          process.env.API_BASE_URL
        }/invoices?per_page=${INVOICES_PER_PAGE}&page=${page}${
          paid !== undefined ? `&paid=${paid ? '1' : '0'}` : ''
        }&orderby=${orderby}&order=${order}&search=${search ?? ""}${
          invoiceType ? `&invoice_type=${invoiceType}` : ''
        }${
          invoicesOnly ? `&invoices_only=${invoicesOnly}` : ''
        }`
      );
    },
  });

  if (error) {
    console.log(
      paid
        ? QUERY_KEYS.INVOICES_PAID.concat(search)
        : QUERY_KEYS.INVOICES_UNPAID.concat(search),
      error
    );
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, page, orderby, order, search, refetch]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseFetchInvoice = (invoiceId: string) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<InvoiceFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.INVOICE,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/invoices/${invoiceId}`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.INVOICE, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response[0], isLoading, isFetching, refetch };
};

export interface UseUpdateInvoicesServicesProps {
  service_id?: number;
  descrizione?: string;
  quantita?: number;
  prezzo_unitario?: number;
  percentuale_iva?: number;
  totale_non_ivato?: number;
  totale?: number;
  dom_no_iva_type_id?: number;
  esente_iva?: number;
  dom_esigibilita_iva_id?: number;
}
export interface UseUpdateInvoicesProps {
  numero?: number;
  numerazione?: string;
  date?: string;
  datepaid?: string;
  totale_non_ivato?: number;
  company_importo_iva?: number;
  totale?: number;
  id_client?: number;
  rag_soc_client?: string;
  dom_invoice_type_id?: number;
  dom_payment_type_id?: number; // missing ** 2 Add possibilità di cambiarlo in fase di new/edit
  dom_payment_mode_id?: number;
  dom_invoice_status_id?: number;
  ordine_acquisto_id_documento?: string;
  ordine_acquisto_codice_cig?: string; // missing ** NOT USED
  dom_stato_liquidazione_codice?: string; // missing ** NOT USED
  importo_bollo?: number;
  acconto?: number;
  pagato?: number;
  services?: UseUpdateInvoicesServicesProps[];
  canceled_invoice?: number;
}

export const UseUpdateInvoices = (invoiceId?: number) => {
  const {
    mutate: updateInvoices,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: UseUpdateInvoicesProps) => {
      return await axiosAuth.patch(
        `${process.env.API_BASE_URL}/invoices/${invoiceId}`,
        {
          numero: props.numero,
          numerazione: props.numerazione ?? "",
          date: props.date,
          datepaid: props.datepaid,
          totale_non_ivato: props.totale_non_ivato,
          company_importo_iva: props.company_importo_iva,
          totale: props.totale,
          id_client: props.id_client,
          dom_invoice_type_id: props.dom_invoice_type_id,
          dom_payment_type_id: 2, // Add possibilità di cambiarlo in fase di new/edit  (XML)
          dom_payment_mode_id: props.dom_payment_mode_id,
          dom_invoice_status_id: props.dom_invoice_status_id,
          ordine_acquisto_id_documento: props.ordine_acquisto_id_documento,
          deposit: props.acconto,
          // 'ordine_acquisto_codice_cig': props.ordine_acquisto_codice_cig, // NOT USED
          // 'dom_stato_liquidazione_codice': props.dom_stato_liquidazione_codice, // NOT USED
          importo_bollo: props.importo_bollo,
          pagato: props.pagato,
          services: props.services?.map((service) => {
            return {
              service_id: service.service_id,
              descrizione: service.descrizione,
              quantita: service.quantita,
              prezzo_unitario: service.prezzo_unitario,
              percentuale_iva: service.percentuale_iva,
              totale_non_ivato: service.totale_non_ivato,
              totale: service.totale,
              esente_iva: service.esente_iva,
              dom_no_iva_type_id: service.dom_no_iva_type_id,
              dom_esigibilita_iva_id: 1, // (XML)
            };
          }),
          canceled_invoice: props.canceled_invoice
        }
      );
    },
  });

  if (error) console.log("UPDATE INVOICES", error);

  return { updateInvoices, isSuccess, isError };
};

export const UsePostInvoices = (canceled_invoice?: number) => {
  const {
    mutate: postInvoices,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: UseUpdateInvoicesProps) => {
      return await axiosAuth.post(`${process.env.API_BASE_URL}/invoices`, {
        numero: props.numero,
        numerazione: props.numerazione ?? "",
        date: props.date,
        datepaid: props.datepaid,
        totale_non_ivato: props.totale_non_ivato,
        company_importo_iva: 0,
        totale: props.totale,
        id_client: props.id_client,
        dom_invoice_type_id: props.dom_invoice_type_id,
        dom_payment_type_id: 2,
        dom_payment_mode_id: props.dom_payment_mode_id,
        dom_invoice_status_id: props.dom_invoice_status_id,
        ordine_acquisto_id_documento: props.ordine_acquisto_id_documento,
        deposit: props.acconto,
        // 'ordine_acquisto_codice_cig': props.ordine_acquisto_codice_cig,
        // 'dom_stato_liquidazione_codice': props.dom_stato_liquidazione_codice,
        importo_bollo: props.importo_bollo,
        pagato: props.pagato,
        services: props.services?.map((service) => {
          return {
            service_id: service.service_id,
            descrizione: service.descrizione,
            quantita: service.quantita,
            prezzo_unitario: service.prezzo_unitario,
            percentuale_iva: service.percentuale_iva,
            totale_non_ivato: service.totale_non_ivato,
            totale: service.totale,
            esente_iva: service.esente_iva,
            dom_no_iva_type_id: service.dom_no_iva_type_id,
            dom_esigibilita_iva_id: 1, // (XML)
          };
        }),
        canceled_invoice: props.canceled_invoice
      });
    },
  });

  if (error) console.log("POST INVOICES", error);

  return { postInvoices, isSuccess, isError };
};

export const UseDeleteInvoice = () => {
  const {
    mutate: deleteInvoice,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (invoiceId?: number) => {
      return await axiosAuth.delete(
        `${process.env.API_BASE_URL}/invoices/${invoiceId}`
      );
    },
  });

  if (error) console.log("DELETE INVOICE", error);

  return { deleteInvoice, isSuccess, isError };
};

export interface UseExportInvoiceProps {
  invoiceId: number;
  company?: string;
  invoiceDate?: string;
  invoiceNumber?: number;
  mode: string;
}

export const UseExportInvoice = async ({
  invoiceId,
  company,
  invoiceDate,
  invoiceNumber,
  mode,
}: UseExportInvoiceProps) => {
  const loadingEnabled = new CustomEvent("exp:loading-enabled");
  const loadingDisabled = new CustomEvent("exp:loading-disabled");
  window.dispatchEvent(loadingEnabled);

  const response = await axiosAuth({
    url: `${process.env.API_BASE_URL}/invoices/${invoiceId}/${mode}`,
    method: "GET",
    responseType: "blob", // important
  })
    .then(function (response) {
      window.dispatchEvent(loadingDisabled);
      return response.data;
    })
    .catch(function (error) {
      window.dispatchEvent(loadingDisabled);
      return error;
    });
  // create file link in browser's memory
  const href = window.URL.createObjectURL(response);
  // create "a" HTML element with href to file & click
  const link = document.createElement("a");
  link.href = href;
  link.setAttribute(
    "download",
    `${company}-${invoiceDate}---${invoiceNumber}.${mode}`
  ); //or any other extension
  document.body.appendChild(link);
  link.click();
  // clean up "a" element & remove ObjectURL
  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};

export const UseExportInvoiceZip = async (
  invoicesId: number[],
  mode: string
) => {
  const loadingEnabled = new CustomEvent("exp:loading-enabled");
  const loadingDisabled = new CustomEvent("exp:loading-disabled");
  window.dispatchEvent(loadingEnabled);

  const response = await axiosAuth({
    url: `${process.env.API_BASE_URL}/invoices/zip/${mode}`,
    method: "POST",
    responseType: "blob",
    data: {
      invoices: invoicesId,
    },
  })
    .then(function (response) {
      window.dispatchEvent(loadingDisabled);
      return response.data;
    })
    .catch(function (error) {
      window.dispatchEvent(loadingDisabled);
      return error;
    });

  // create file link in browser's memory
  const href = window.URL.createObjectURL(response);
  // create "a" HTML element with href to file & click
  const link = document.createElement("a");
  link.href = href;
  link.setAttribute("download", `fatture-${mode}.zip`); //or any other extension
  document.body.appendChild(link);
  link.click();
  // clean up "a" element & remove ObjectURL
  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};

export const UseExportInvoicesCsv = async (
  { paid, page, orderby, order, search, ids, exp }: useFetchInvoicesProps,
  count: number
) => {
  const loadingEnabled = new CustomEvent("exp:loading-enabled");
  const loadingDisabled = new CustomEvent("exp:loading-disabled");
  window.dispatchEvent(loadingEnabled);

  const response = await axiosAuth({
    url: `${process.env.API_BASE_URL}/invoices?per_page=${INVOICES_PER_PAGE}${
      page ? "&page=" + page : ""
    }${paid ? "&paid=" + paid : ""}${orderby ? "&orderby=" + orderby : ""}${
      order ? "&order=" + order : ""
    }${search ? "&search=" + search : ""}
    ${exp ? "&export=" + exp : ""}${ids?.map((id) => {
      return "&ids%5B%5D=" + id;
    })}`,
    method: "GET",
    responseType: "blob", // important
  })
    .then(function (response) {
      window.dispatchEvent(loadingDisabled);
      return response.data;
    })
    .catch(function (error) {
      window.dispatchEvent(loadingDisabled);
      return error;
    });

  const href = window.URL.createObjectURL(response);

  const link = document.createElement("a");
  link.href = href;
  link.setAttribute(
    "download",
    `fatture-${paid ? "pagate" : "non-pagate"}--${count}.${exp}`
  );
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};

export const UseExportAllInvoicesCsv = async (
  { paid, page, orderby, order, search, ids, exp }: useFetchInvoicesProps,
  count: number
) => {
  const loadingEnabled = new CustomEvent("exp:loading-enabled");
  const loadingDisabled = new CustomEvent("exp:loading-disabled");
  window.dispatchEvent(loadingEnabled);

  const response = await axiosAuth({
    url: `${process.env.API_BASE_URL}/invoices?${page ? "&page=" + page : ""}${
      paid ? "&paid=" + paid : ""
    }${orderby ? "&orderby=" + orderby : ""}${order ? "&order=" + order : ""}${
      search ? "&search=" + search : ""
    }
    ${exp ? "&export=" + exp : ""}${ids?.map((id) => {
      return "&ids%5B%5D=" + id;
    })}`,
    method: "GET",
    responseType: "blob", // important
  })
    .then(function (response) {
      window.dispatchEvent(loadingDisabled);
      return response.data;
    })
    .catch(function (error) {
      window.dispatchEvent(loadingDisabled);
      return error;
    });

  const href = window.URL.createObjectURL(response);

  const link = document.createElement("a");
  link.href = href;
  link.setAttribute(
    "download",
    `fatture-${paid ? "pagate" : "non-pagate"}--${count}.${exp}`
  );
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};
