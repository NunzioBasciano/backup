import { NewVoucherServicesProps } from '@/types/logged/vouchers/newVoucher';
import { toEuroString } from '../utils';

export const getTotal = (serviceArray: any[]) => {
  const partialArray: number[] = [];
  serviceArray.map((item) => {
    partialArray.push(item.hour_cost * item.hours);
  });
  return toEuroString(partialArray.reduce((a, b) => a + b, 0));
};
