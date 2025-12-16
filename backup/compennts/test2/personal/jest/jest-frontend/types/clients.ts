import { PaginateListingProps } from ".";

export interface ClientsListFetchProps {
  success: boolean;
  response: ClientsListProps;
}

export interface ClientsFetchProps {
  success: boolean;
  response: ClientProps[];
}

export interface ClientsListProps extends PaginateListingProps {
  data: ClientProps[];
}

export interface ClientProps {
  id: number;
  ragione_sociale: string;
  descrizione_attivita: string;
  codice_fiscale: string;
  partita_iva: string;
  comune_legale: string;
  provincia_legale: string;
  cap_legale: string;
  indirizzo_legale: string;
  comune_operativa: string;
  provincia_operativa: string;
  cap_operativa: string;
  indirizzo_operativa: string;
  natura_giuridica: {
    id: number;
    descr: string;
  };
  contatto_iniziale: string;
  dimesso: number;
  diretto: number;
  telefono: string;
  mobile: string;
  codice_ateco: string;
  unione_mestiere: string;
  job_id: number;
  email: string;
  sito_web: string;
  pec: string;
  type_client: number;
  company_vat: string;
  company_rag_soc: string;
  id_paese: string;
  codice_destinatario: string;
  labels: ClientLabelsProps;
  tags: [];
  job_info: {
    micro: {
      id: number;
      descr: string;
    };
    macro: {
      id: number;
      descr: string;
    };
  };
  deleted: number;
}

export interface ClientLabelsProps {
  artigiano: number;
  collaboratore: number;
  erogatore: number;
  procacciatore: number;
  socio_cna: number;
}

export interface ClientServicesProps {
  service_id: number;
  dom_no_iva_type_id: number;
  esente_iva: string;
  prezzo_unitario: number;
  quantita: number;
  percentuale_iva: number;
  totale_non_ivato: number;
  totale: number;
  descrizione: string;
  dom_esigibilita_iva_id: number;
}

export interface ClientJobsFetchProps {
  success: boolean;
  response: ClientJobsProps[];
}
export interface ClientJobsProps {
  macro_id: number;
  macro_descr: string;
  micro_id: number;
  micro_descr: string;
}

export interface ClientCitiesFetchProps {
  success: boolean;
  response: ClientCitiesProps[];
}
export interface ClientCitiesDistinctFetchProps {
  success: boolean;
  response: string[];
}

export interface ClientCitiesProps {
  id: number;
  city: string;
  province: string;
  zip: string;
}

export interface ClientMestieriFetchProps {
  success: boolean;
  response: {
    mestieri: string[];
  };
}

export interface UploadInfoFetchProps {
  success: boolean;
  response: UploadInfoProps;
}

export interface UploadInfoProps {
  file_size: string;
  last_modified: string;
}
