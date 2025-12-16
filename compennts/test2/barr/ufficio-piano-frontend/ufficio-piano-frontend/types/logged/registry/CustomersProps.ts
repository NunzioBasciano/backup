import { ProjectProps } from '../projects/projectProps';
import { MunicipalityProps } from '../users/tabContentBody';
import { DefaultProps } from './defaultProps';

export interface CustomersProps {
  id?: number;
  firstname: string;
  lastname: string;
  cf_code: string;
  birth_place: string;
  birth_date: string;
  sex: string;
  address: string;
  municipality_id: number;
  municipality?: MunicipalityProps | null;
  doc_type: string;
  doc_no: string;
  recipient_id: number;
  recipient?: DefaultProps | null;
  emp_status_id: number;
  emp_status?: DefaultProps;
  age_id: number;
  age?: DefaultProps | null;
  qualification_id: number;
  qualification?: DefaultProps | null;
  income: number;
  court: string;
  phone: string;
  email: string;
  status?: number;
  income_year: number;
  tutor: string;
  tutor_doc_no: string;
  projects?: ProjectProps[];
}
