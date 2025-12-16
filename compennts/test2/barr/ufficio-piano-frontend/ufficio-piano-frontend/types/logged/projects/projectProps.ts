import { DefaultProps } from '../registry/defaultProps';
import { NewVoucherServicesProps } from '../vouchers/newVoucher';
import { ActionsProps } from './actions';

export interface ProjectProps {
  amount: number;
  created_at: string;
  cup: string;
  customers_count: number;
  date_from: string;
  date_to: string;
  id: number;
  name: string;
  no_cup: 0 | 1;
  quotes: QuoteProps[];
  status: 0 | 1;
  updated_at: string;
  actions?: ActionsProps[];
  customers?: ProjectResponseProps;
  services: NewVoucherServicesProps[];
}

export interface QuoteProps {
  amount: number;
  used?: number;
  remaining?: number;
  municipality?: DefaultProps;
  municipality_id?: number;
}

export interface ProjectResponseProps {
  current_page: number;
  data: ProjectProps[] /* | Customer[] */ /* | null */;
  first_page_url: number;
  from: number;
  last_page: number;
  last_page_url: number;
  next_page_url: number;
  path: string;
  per_page: number;
  prev_page_url: number;
  to: number;
  total: number;
}

export interface Customer {
  id: number;
  customer_id: number;
  firstname: string;
  lastname: string;
  cf_code: string;
  municipality: DefaultProps;
  customer_status: number;
  project_customer_status: number;
  services_total: number;
}
