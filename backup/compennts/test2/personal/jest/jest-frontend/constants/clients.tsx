import { OrderProps } from "@/components";
import { ASC_ORDER, ICON } from ".";

export const CLIENTS_PER_PAGE: number = 25;

export const CLIENTS_TABS: Record<
  string,
  { id: number; label: string; value: string; icon?: string }
> = {
  COMPANIES: {
    id: 1,
    label: "imprese",
    value: "companies",
    icon: ICON.apartment,
  },
  CONSULTANTS: {
    id: 2,
    label: "consulenti",
    value: "consultants",
    icon: ICON.group,
  },
  PERSONS: {
    id: 3,
    label: "persone",
    value: "persons",
    icon: ICON.person,
  },
};

export const CLIENTS_TABS_ARRAY: {
  id: number;
  label: string;
  value: string;
  icon?: string;
}[] = [CLIENTS_TABS.COMPANIES, CLIENTS_TABS.CONSULTANTS, CLIENTS_TABS.PERSONS];

export const COMPANIES_ORDERS: Record<string, OrderProps> = {
  CLIENT: {
    label: "cliente",
    orderby: "ragione_sociale",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: true,
  },
  SEDE_LEGALE: {
    label: "sede legale",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
  DESCRIZIONE_ATTIVITA: {
    label: "descrizione attività",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: false,
  },
  MESTIERE: {
    label: "mestiere",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
  CODICE_ATECO: {
    label: "codice ateco",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
};

export const COMPANIES_ORDERSBY_ARRAY: OrderProps[] = [
  COMPANIES_ORDERS.CLIENT,
  COMPANIES_ORDERS.SEDE_LEGALE,
  COMPANIES_ORDERS.DESCRIZIONE_ATTIVITA,
  COMPANIES_ORDERS.MESTIERE,
  COMPANIES_ORDERS.CODICE_ATECO,
];

export const CONSULTANTS_ORDERS: Record<string, OrderProps> = {
  CLIENT: {
    label: "ragione sociale",
    orderby: "ragione_sociale",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: true,
  },
  CODICE_FISCALE: {
    label: "codice fiscale",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
  SEDE_LEGALE: {
    label: "sede legale",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
  DESCRIZIONE_ATTIVITA: {
    label: "descrizione attività",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: false,
  },
  CODICE_ATECO: {
    label: "codice ateco",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
};

export const CONSULTANTS_ORDERSBY_ARRAY: OrderProps[] = [
  CONSULTANTS_ORDERS.CLIENT,
  CONSULTANTS_ORDERS.CODICE_FISCALE,
  CONSULTANTS_ORDERS.SEDE_LEGALE,
  CONSULTANTS_ORDERS.DESCRIZIONE_ATTIVITA,
  CONSULTANTS_ORDERS.CODICE_ATECO,
];

export const PERSONS_ORDERS: Record<string, OrderProps> = {
  CLIENT: {
    label: "nome cognome",
    orderby: "ragione_sociale",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: true,
  },
  CODICE_FISCALE: {
    label: "codice fiscale",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
  AZIENDA_ASSOCIATA: {
    label: "azienda associata",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
  INDIRIZZO: {
    label: "indirizzo",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
};

export const PERSONS_ORDERSBY_ARRAY: OrderProps[] = [
  PERSONS_ORDERS.CLIENT,
  PERSONS_ORDERS.CODICE_FISCALE,
  PERSONS_ORDERS.AZIENDA_ASSOCIATA,
  PERSONS_ORDERS.INDIRIZZO,
];
