export interface NewVoucherServicesProps {
  project_customer_service_id: number;
  service_name: string;
  hours: number;
  hour_cost: number;
}

export interface NewVoucherProps {
  id?: number;
  project_customer_id: number | undefined;
  id_user: number | undefined;
  cig: string;
  grant_det: string;
  issue_date_from: string;
  issue_date_to: string;
  /*   company: CompanyProps; */
  grant_amount: string | number;
  services: NewVoucherServicesProps[];
  is_flat_rate: 0 | 1;
}

export interface CompanyProps {
  id: number;
  name: string;
}
