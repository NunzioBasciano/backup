import { BeneficiaryServices } from '@/components/logged/voucher/ServiceDynamicSectionVoucher';

export const generateServicesVoucherArray = (array: BeneficiaryServices[]) => {
  if (array) {
    const result = array.map((item) => {
      return {
        value: item.project_customer_service_id,
        label: item.service_name,
        hours: item.hours,
        hour_cost: item.total / item.hours,
      };
    });
    return result;
  }
};
