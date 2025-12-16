import { UserCompanyProps } from ".";

export interface CompanyFetchProps {
  success: boolean;
  response: CompanyProps[];
}

export interface CompanyProps {
  id: number;
  logo: string;
  ragione_sociale: string;
  codice_fiscale: string;
  partita_iva: string;
  sede_legale: string;
  comune_legale: string;
  provincia_legale: string;
  cap_legale: string;
  indirizzo_legale: string;
  sede_operativa: string;
  provincia_operativa: string;
  comune_operativa: string;
  cap_operativa: string;
  indirizzo_operativa: string;
  telefono: string;
  mobile: string;
  pec: string;
  coordinate_bancarie: string;
  email: string;
  sito_web: string;
  tipo_fattura: {
    id: number;
    descr: string;
    code: string;
  };
  attestato: number;
  id_paese: string;
  id_codice: string;
  dom_regime_fiscale_id: {
    id: number;
    descr: string;
    code: string;
  };
  iscrizione_rea_ufficio: string;
  iscrizione_rea_numero: string;
  dom_stato_liquidazione_id: {
    id: number;
    descr: string;
    code: string;
  };
  users: UserCompanyProps[];
}

export interface CompanyServicesFetchProps {
  success: boolean;
  response: CompanyServicesProps[];
}

export interface CompanyServicesProps {
  id: number;
  description: string;
  is_active: number;
  tot_services_type: number;
  service_type: {
    id: number;
    description: string;
    is_active: number;
  };
}

export interface CompanyServicesTypeFetchProps {
  success: boolean;
  response: CompanyServicesTypeProps[];
}

export interface CompanyServicesTypeProps {
  service_type_id: number;
  service_type_name: string;
  tot_services: number;
}

export interface ComapnyServicesByTypeFetchProps {
  success: boolean;
  response: CompanyServicesByTypeProps;
}

export interface CompanyServicesByTypeProps {
  service_type_id: number;
  service_type_name: string;
  services_cat_name?: string;
  total_srv: number;
  total_imp: number;
  total_res: number;
  total_fat: number;
  total_inc: number;
  total_ero: {
    amount: number;
    list: ListPrcErg[];
  };
  total_pro: {
    amount: number;
    list: ListPrcErg[];
  };
  services: CompanyServiceByTypeProps[];
}

export interface CompanyServiceByTypeProps {
  id: number;
  date: string;
  exp_date: string;
  client: {
    id: number;
    name: string;
  };
  operator: {
    id: number;
    name: string;
  };
  imp: number;
  res: number;
  fat: boolean;
  inc: boolean;
  ero: {
    id: number;
    name: string;
    prc: number;
    paid: boolean;
  };
  pro: {
    id: number;
    name: string;
    prc: number;
    paid: boolean;
  };
  note: string;
  invoice_id: string;
}

export interface ListPrcErg {
  id: number;
  name: string;
  amount: number;
  unpaid: number;
  paid: number;
}
