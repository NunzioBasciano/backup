import { OrderProps } from "@/components";
import { ASC_ORDER, DESC_ORDER } from ".";

export const SERVICES_PER_PAGE: number = 25;

export const SERVICES_TABS: Record<string, { label: string; value: string }> = {
  INVOICED: {
    label: "fatturati",
    value: "invoiced",
  },
  UNINVOICED: {
    label: "non fatturati",
    value: "uninvoiced",
  },
};

export const SERVICES_ORDERS: Record<string, OrderProps> = {
  DATA: {
    label: "data",
    orderby: "created_at",
    defaultOrder: DESC_ORDER,
    column_value: 2,
    order_enable: true,
  },
  SERVICE: {
    label: "servizio",
    orderby: "services",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: true,
  },
  CLIENT: {
    label: "cliente",
    orderby: "client",
    defaultOrder: ASC_ORDER,
    column_value: 3,
    order_enable: true,
  },
  IMPORTO: {
    label: "importo",
    orderby: "importo",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: true,
  },
  OPERATOR: {
    label: "operatore",
    orderby: "",
    defaultOrder: ASC_ORDER,
    column_value: 2,
    order_enable: false,
  },
};

export const SERVICES_ORDERSBY_ARRAY: OrderProps[] = [
  SERVICES_ORDERS.DATA,
  SERVICES_ORDERS.SERVICE,
  SERVICES_ORDERS.CLIENT,
  SERVICES_ORDERS.IMPORTO,
  SERVICES_ORDERS.OPERATOR,
];
