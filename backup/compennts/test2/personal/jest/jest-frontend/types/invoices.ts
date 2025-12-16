import { PaginateListingProps } from ".";

export interface InvoiceNextFetchProps {
  success: boolean;
  response: {
    company_id: number;
    year: number;
    next_invoice_no: number;
  };
}
export interface InvoiceFetchProps {
  success: boolean;
  response: InvoiceProps[];
}
export interface InvoicesListFetchProps {
  success: boolean;
  response: InvoicesListProps;
}

export interface InvoicesListProps extends PaginateListingProps {
  data: InvoiceProps[];
}

export interface InvoiceProps {
  id: number;
  numero: number;
  numerazione: string;
  date: string;
  datepaid: string;
  anno: number;
  descrizione: string;
  rimborso_spese: string;
  totale_non_ivato: number;
  company_importo_iva: number;
  totale: number;
  id_company: number;
  company_ragione_sociale: string;
  company_pi: string;
  company_cf: string;
  company_provincia: string;
  company_comune: string;
  company_cap: string;
  company_indirizzo: string;
  company_email: string;
  company_pec: string;
  company_telefono: string;
  company_iban: string;
  id_client: number;
  client_ragione_sociale: string;
  client_pi: string;
  client_cf: string;
  client_provincia: string;
  client_comune: string;
  client_cap: string;
  client_indirizzo: string;
  last_update: string;
  id_fattura_elettronica: string;
  dom_invoice_type_id: number;
  dom_currency_id: number;
  dom_payment_type_id: number;
  dom_payment_mode_id: number;
  dom_invoice_status_id: number;
  ordine_acquisto_id_documento: string;
  ordine_acquisto_codice_cig: string;
  dom_stato_liquidazione_codice: string;
  client_pec: string;
  client_codice_destinatario: string;
  importo_bollo: number;
  pagato: number;
  created_at: string;
  updated_at: string;
  invoice_status: string;
  payment_method: string;
  deposit?: number;
  invoice_services: InvoiceServicesProps[];
  annullato?: boolean;
}

export interface InvoiceServicesProps {
  service_id?: number;
  dom_no_iva_type_id?: number;
  esente_iva?: number;
  prezzo_unitario?: number;
  quantita?: number;
  percentuale_iva?: number;
  totale_non_ivato?: number;
  totale?: number;
  descrizione?: string;
  dom_esigibilita_iva_id?: number;
}
