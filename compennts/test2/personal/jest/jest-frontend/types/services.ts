import { PaginateListingProps } from ".";

export interface ServicesListFetchProps {
  success: boolean;
  response: ServicesListProps;
}
export interface ServicesFetchProps {
  success: boolean;
  response: ServiceProps[];
}
export interface ServicesListProps extends PaginateListingProps {
  data: ServiceProps[];
}

export interface ServiceProps {
  id: number;
  type_service: {
    id: number;
    name: string;
  };
  company: {
    id: number;
    name: string;
  };
  client: {
    id: number;
    name: string;
    type: number;
  };
  date: string;
  exp_date: string;
  importo: number;
  note: string;
  residuo: number;
  fatturato: number;
  incassato: number;
  operator: {
    id: number;
    name: string;
  };
  procacciatore: PrcErg;
  erogatore: PrcErg;
}

export interface PrcErg {
  id?: number;
  ruolo?: string;
  name?: string;
  costo: number;
  percentuale: number;
  quota: number;
  pagato?: number;
}

export interface ServicesTypeFetchProps {
  success: boolean;
  response: ServicesTypeProps[];
}

export interface ServicesTypeProps {
  id: number;
  description: string;
  note: string;
  is_active: number;
  company_id: number;
  dom_cat_service_type_id: number;
}
