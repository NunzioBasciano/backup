import { REQUEST_CARD } from '@/constants/requests/requestCard';
import { toEuroString } from '@/helpers';
import { RequestsProps } from '@/helpers/requests';
import React from 'react';
interface RequestCardProps {
  onDrag: (
    e: React.DragEvent<HTMLDivElement>,
    fromDiv: string,
    item: RequestsProps,
  ) => void;
  index: number;
  divId: string;
  item: RequestsProps;
}
function RequestCard(props: RequestCardProps) {
  const { onDrag, index, divId, item } = props;
  return (
    <div
      className="w-full cursor-pointer font-inter font-normal border-[1px] border-lavender_base bg-white shadow-[0_4px_12px_0_rgba(149,148,148,0.15)]"
      key={index}
      draggable
      onDragStart={(e) => onDrag(e, divId, item)}
    >
      {/* prima riga */}
      <div className="border-b-[1px] border-lavender_base py-[10px] px-[20px] flex items-center justify-center bg-lavender_10 text-[16px] leading-[22px] tracking-[0px] text-indigo_base">
        {item.voucher_code}
      </div>
      {/* seconda riga */}
      <div className="py-[14px] px-[20px] text-center border-b-[1px] border-lavender_base">
        <div className="font-medium text-[24px] leading-[100%] tracking-[-0.5px] text-gray_100">
          {item.project.name}
        </div>
        <div className="font-medium text-[24px] leading-[100%] tracking-[0px] text-gray_100 mt-[10px]">
          <div className="flex items-center justify-center gap-[4px] font-normal text-[14px]">
            <div className="text-gray_40 uppercase">{REQUEST_CARD.CUP}</div>
            <div className="text-gray_100"> {item.project.cup} </div>
          </div>
        </div>
      </div>

      {/* terza riga */}
      <div className="border-b-[1px] border-lavender_base py-[10px] px-[20px] text-center">
        <div className="font-normal text-[12px] leading-[100%] tracking-[0px] text-gray_40 uppercase">
          {REQUEST_CARD.COMPANY_PROVIDER}
        </div>
        <div className="font-medium text-[22px] leading-[100%] tracking-[0.5px] text-gray_100 mt-[10px]">
          {item.company.name}
        </div>
      </div>

      {/* quarta riga */}
      <div className=" py-[30px] px-[20px] text-center">
        <div className="font-normal text-[12px] leading-[100%] tracking-[0px] text-gray_40 uppercase">
          {REQUEST_CARD.TOTAL_AMOUNT}
        </div>
        <div className="font-medium text-[32px] leading-[100%] tracking-[0.5px] text-gray_100 mt-[6px]">
          {toEuroString(item.grant_amount)}
        </div>
        <div className="font-normal text-[14px] leading-[24px] tracking-[0px] text-gray_100 mt-[6px]">
          {REQUEST_CARD.BENEFICIARY}
        </div>
        <div className="font-medium text-[14px] leading-[24px] tracking-[0px] text-gray_100">
          {item.beneficiary.firstname + ' ' + item.beneficiary.lastname}
        </div>
      </div>
    </div>
  );
}

export default RequestCard;
