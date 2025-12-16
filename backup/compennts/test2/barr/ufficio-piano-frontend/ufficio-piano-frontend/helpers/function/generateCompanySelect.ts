import { CompanyList } from '../voucher';

export function generateCompanySelect(
  companyList: CompanyList[],
): { value: number; label: string }[] {
  return companyList.map((company) => ({
    value: company.id,
    label: company.name,
  }));
}
