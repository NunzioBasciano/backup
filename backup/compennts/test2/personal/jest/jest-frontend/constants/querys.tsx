import { QueryKey } from "@tanstack/react-query";

export const QUERY_KEYS: Record<string, QueryKey> = {
  SESSION: ["Session"],
  COMPANIES: ["Companies"],
  USERS: ["Users"],
  USER: ["User"],
  USER_META: ["User Meta"],
  USER_ALL_NOTIFY: ["User All Notify"],
  USER_NOTIFY: ["User Notify"],
  COMPANY_SERVICES_CATS_TOT: ["Company Services Cats Tot"],
  COMPANY_SERVICES_CAT_TOT: ["Company Services Cat Tot"],
  COMPANY_TYPE_SERVICES: ["Company Type Services"],
  CATEGORY_COMPANY_SERVICES: ["Category Company Services"],
  CATEGORY_COMPANY_TYPE_SERVICES: ["Category Company Type Services"],
  SERVICE: ["Service"],
  SERVICES_INVOICED: ["Invoiced Services"],
  SERVICES_UNINVOICED: ["Uninvoiced Services"],
  COMPANY_SERVICES_BY_TYPE: ["Company Services by Type"],
  SERVICES_BY_TYPE: ["Services by Type"],
  INVOICES_PAID: ["Invoices Paid"],
  INVOICES_UNPAID: ["Invoices Unpaid"],
  INVOICES_CREDIT_NOTE: ["Invoices Credit Note"],
  INVOICE: ["Invoice"],
  INVOICES_NEXT: ["Invoice Next"],
  INVOICES_EXP: ["Invoice EXP"],
  CLIENT: ["Client"],
  CLIENTS_COMPANIES: ["Clients Companies"],
  CLIENTS_CONSULTANTS: ["Clients Consultants"],
  CLIENTS_PERSONS: ["Clients Persons"],
  CLIENTS_JOBS: ["Clients Jobs"],
  CLIENTS_CITIES: ["Clients Cities"],
  CLIENTS_MESTIERI: ["Clients Mestieri"],
  DASHBOARD: ["Dashboarda Data"],
  UPLOAD_INFO: ["Upload Info"],
};

export const DOM_QUERY_KEYS: Record<string, QueryKey> = {
  regime_fiscale: ["Domains Regime Fiscale"],
  stato_liquidazione: ["Domains Stato Liquidazione"],
  invoice_type: ["Domains Tipo Fattura"],
  invoice_status: ["Domains Status Fattura"],
  payment_mode: ["Domains Metodo di Pagamento"],
  no_iva_type: ["Domains No IVA Type"],
  micro_job: ["Domains Micro Job"],
  macro_job: ["Domains Macro Job"],
  natura_giuridica: ["Domains Natura Giuridica"],
  cat_service_type: ["Domains Categoria Service Type"],
};

export const ASC_ORDER: string = "ASC",
  DESC_ORDER: string = "DESC";

export const startYear = 2016;

export const client_deleted = "_cliente_cancellato";
