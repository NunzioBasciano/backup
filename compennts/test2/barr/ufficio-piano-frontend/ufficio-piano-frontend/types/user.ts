interface UserLevel {
  id: number;
  descr: string;
}

export interface UserProps {
  id: number;
  level: UserLevel;
  level_id: number;
  municipality: any | null; // da sistemare
  firstname: string | null;
  lastname: string | null;
  company_name: string | null;
  cf_code: string | null;
  vat_number: string | null;
  registered_office: string | null;
  operational_office: string | null;
  legal_representative: string | null;
  phone: string | null;
  email: string;
  tfa_code: string | null;
  tfa_expires_at: string | null;
  last_pw_at: string | null;
  status: number;
  created_at: string;
  updated_at: string;
  municipality_id: number;
}
