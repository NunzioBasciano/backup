import { ServiceEditVoucherProps } from '@/app/(logged)/voucher/[id]/edit/page';

export const generateObjectFromArray = (array: ServiceEditVoucherProps[]) => {
  return Object.fromEntries(array.map((item, index) => [index, item]));
};
