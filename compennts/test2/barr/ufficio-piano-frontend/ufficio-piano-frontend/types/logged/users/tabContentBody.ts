import { DefaultProps } from '../registry/defaultProps';

export interface TabContentBodyProps {
  type:
    | '1'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '8'
    | '9'
    | '10'
    | '11'
    | '12'
    | '13';
  id?: number;
  firstname?: string;
  lastname?: string;
  email?: string;
  emp_status?: DefaultProps | undefined;
  status?: number;
  buttonText?: string;
  municipality?: MunicipalityProps | DefaultProps;
  municipality_id?: number;
  company_name?: string;
  cf_code?: string;
  projectName?: string;
  clipCode?: string;
  dateStart_dateEnd?: string;
  totalAmount?: string;
  lentiniAmount?: string;
  carlentiniAmount?: string;
  francofonteAmount?: string;
  cup?: string;
  serviceCode?: string;
  serviceDescr?: string;
  actionDescr?: string;
  actionId?: number;
  municipalityName?: string;
  municipalityAmount?: number;
  setIsModalOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  setServiceId?: React.Dispatch<React.SetStateAction<number | null>>;
  idVoucher?: string;
  beneficiaryName?: string;
  grantAmount?: string;
  cooperativeName?: string;
  voucherCode?: string;
  isCooperative?: boolean;
}

export interface MunicipalityProps {
  id: number;
  name: string;
  zip?: string;
  dist?: string;
}
