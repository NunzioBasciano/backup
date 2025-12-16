import { CardRowProps } from '@/types/logged/cardRowProps';
import React from 'react';

function CardRow(props: CardRowProps) {
  const { firstChild, secondChild, thirdChild } = props;
  return (
    <div className="flex items-center justify-between  border-t-[1px] border-t-lavender_base  py-[10px] px-[20px]">
      <div className="w-1/3 text-[12px] leading-[16px] text-gray_100">
        {firstChild}
      </div>
      <div className="w-1/3 text-[16px] leading-[20px] text-gray_100 flex items-center justify-center gap-[6px]">
        <div>{secondChild}</div>
        <div className="text-[12px] leading-[16px] text-indigo_40">Ore</div>
      </div>
      <div className="w-1/3 text-[20px] leading-[32px] text-gray_100 text-right">
        {thirdChild}
      </div>
    </div>
  );
}

export default CardRow;
