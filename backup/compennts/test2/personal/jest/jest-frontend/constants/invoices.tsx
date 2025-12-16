import { OrderProps } from "@/components";
import { ASC_ORDER, DESC_ORDER } from ".";

export const INVOICES_PER_PAGE: number = 25;

export const INVOICES_TABS: Record<string, { label: string; value: string }> = {
  INVOICED: {
    label: "pagate",
    value: "paid",
  },
  UNINVOICED: {
    label: "non pagate",
    value: "unpaid",
  },
  CREDIT_NOTE: {
    label: "note di credito",
    value: "credit",
  }
};

export const INVOICES_ORDERS: Record<string, OrderProps> = {
  DATA: {
    label: "data",
    orderby: "date",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  NUMERO: {
    label: "#",
    orderby: "numero",
    defaultOrder: DESC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  TYPE: {
    label: "tipo",
    orderby: "dom_invoice_type_id",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  CLIENT: {
    label: "cliente",
    orderby: "client_ragione_sociale",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: true,
  },
  IMPORTO: {
    label: "importo",
    orderby: "totale",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  METHOD: {
    label: "metodo",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: false,
  },
  STATUS: {
    label: "status",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: false,
  },
  PAYMENT_DATA: {
    label: "data di pagamento",
    orderby: "datepaid",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: true,
  },
};

export const INVOICES_ORDERSBY_ARRAY: OrderProps[] = [
  INVOICES_ORDERS.DATA,
  INVOICES_ORDERS.NUMERO,
  INVOICES_ORDERS.TYPE,
  INVOICES_ORDERS.CLIENT,
  INVOICES_ORDERS.IMPORTO,
  INVOICES_ORDERS.METHOD,
  INVOICES_ORDERS.STATUS,
  INVOICES_ORDERS.PAYMENT_DATA,
];

export const UNINVOICES_ORDERS: Record<string, OrderProps> = {
  DATA: {
    label: "data",
    orderby: "date",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  NUMERO: {
    label: "#",
    orderby: "numero",
    defaultOrder: DESC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  TYPE: {
    label: "tipo",
    orderby: "dom_invoice_type_id",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  CLIENT: {
    label: "cliente",
    orderby: "client_ragione_sociale",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: true,
  },
  ACCONTO: {
    label: "acconto",
    orderby: "deposit",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  IMPORTO: {
    label: "importo",
    orderby: "totale",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: true,
  },
  METHOD: {
    label: "metodo",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: false,
  },
  STATUS: {
    label: "status",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 1,
    order_enable: false,
  },
  PAYMENT_DATA: {
    label: "data di pagamento",
    orderby: "datepaid",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: true,
  },
};

export const UNINVOICES_ORDERSBY_ARRAY: OrderProps[] = [
  UNINVOICES_ORDERS.DATA,
  UNINVOICES_ORDERS.NUMERO,
  UNINVOICES_ORDERS.TYPE,
  UNINVOICES_ORDERS.CLIENT,
  UNINVOICES_ORDERS.ACCONTO,
  UNINVOICES_ORDERS.IMPORTO,
  UNINVOICES_ORDERS.METHOD,
  UNINVOICES_ORDERS.STATUS,
  UNINVOICES_ORDERS.PAYMENT_DATA,
];


export const CREDIT_NOTE_TYPE = 4
export const RECEIPT_NOTE_TYPE = 7