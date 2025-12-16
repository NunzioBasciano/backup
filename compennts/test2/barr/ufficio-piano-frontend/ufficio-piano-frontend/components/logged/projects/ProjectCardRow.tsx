import { PROJECT_CARD_ROW } from '@/constants/projects/projectCardRow';
import React from 'react';

interface ProjectCardRowProps {
  municipality: string;
  amount: string;
  result: string;
  isLastRow?: boolean;
}

function ProjectCardRow(props: ProjectCardRowProps) {
  const { municipality, amount, result, isLastRow } = props;
  return (
    <div
      className={`flex items-start justify-between py-[10px] px-[20px] ${!isLastRow && 'border-b-[1px] border-b-lavender_base'}`}
    >
      <div className="">
        <div className="text-[12px] leading-[100%] text-indigo_40">
          {PROJECT_CARD_ROW.QUOTE} {municipality}
        </div>
        <div className="text-[20px] leading-[32px] text-gray_100">{amount}</div>
      </div>
      <div className="">
        <div className="text-[12px] leading-[100%] text-indigo_40">
          {PROJECT_CARD_ROW.BUDGET_REMAINING}
        </div>
        <div className="text-[16px] leading-[28px] text-[#316AE8]">
          {result}
        </div>
      </div>
    </div>
  );
}

export default ProjectCardRow;
