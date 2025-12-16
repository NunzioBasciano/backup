import { NEW_VOUCHER } from '@/constants/voucher/newVoucher';
import { toEuroString } from '@/helpers';
import React from 'react';
import CardRow from '../CardRow';
import { NewVoucherServicesProps } from '@/types/logged/vouchers/newVoucher';
import { ServiceEditVoucherProps } from '@/app/(logged)/voucher/[id]/edit/page';

interface NewVoucherCardProps {
  beneficiaryName?: string;
  totalVoucherAmount?: number;
  serviceArray?: NewVoucherServicesProps[] | ServiceEditVoucherProps[];
}

function NewVoucherCard(props: NewVoucherCardProps) {
  const { beneficiaryName, totalVoucherAmount, serviceArray } = props;
  return (
    <div className="bg-lavender_10 border-[1px] border-lavender_base whitespace-nowrap font-inter font-normal tracking-[0px] min-w-[360px] max-h-fit">
      <div className="flex flex-col gap-[10px] py-[10px] px-[20px]">
        <div className=" text-[16px] leading-[20px] text-gray_100">
          {NEW_VOUCHER.CARD.voucher}
        </div>
      </div>
      {beneficiaryName && (
        <div className="flex flex-col gap-[10px] border-t-[1px] border-t-lavender_base py-[10px] px-[20px]">
          <div className=" text-[16px] leading-[20px] text-gray_100">
            {beneficiaryName}
          </div>
        </div>
      )}
      {serviceArray?.length !== 0 &&
        serviceArray?.map((item, i) => (
          <CardRow
            key={i}
            firstChild={item.service_name.split('-')[0]}
            secondChild={String(item.hours)}
            thirdChild={toEuroString(String(item.hours * item.hour_cost))}
          />
        ))}

      {/* 
      {serviceArray?.length !== 0 && (
        <div className="flex items-center justify-between gap-[10px]  py-[10px] px-[20px]">
          <div className=" text-[12px] leading-[16px] text-indigo_40">
            Importo totale assegnato
          </div>
          <div className=" text-[20px] leading-[32px] text-right text-gray_100">
            {serviceArray && getTotal(serviceArray)}
            {totalVoucherAmount && toEuroString(totalVoucherAmount)}
          </div>
        </div>
      )} */}
      {totalVoucherAmount && (
        <div className="flex items-center justify-between gap-[10px]  py-[10px] px-[20px] border-t-[1px] border-t-lavender_base">
          <div className=" text-[12px] leading-[16px] text-indigo_40">
            Importo totale assegnato
          </div>
          <div className=" text-[20px] leading-[32px] text-right text-gray_100">
            {totalVoucherAmount && toEuroString(totalVoucherAmount)}
          </div>
        </div>
      )}
    </div>
  );
}

export default NewVoucherCard;
