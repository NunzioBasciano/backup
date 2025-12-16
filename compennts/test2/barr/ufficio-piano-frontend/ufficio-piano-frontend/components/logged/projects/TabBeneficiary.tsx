import React from 'react';
import SingleImage from '../../../public/projects/single.svg';
import FamilyImage from '../../../public/projects/family.svg';
import { TabBeneficiaryProps } from '@/types/logged/projects/tabBeneficiaryProps';

function TabBeneficiary(props: TabBeneficiaryProps) {
  const { title, isActive } = props;
  return (
    <div
      className={`px-[20px] py-[20px] w-full flex items-center gap-[20px] ${isActive ? 'bg-lavender_10' : 'bg-white'} w-1/2 border-[1px] border-gray_10 shadow-[0_4px_12px_0_rgba(149,148,148,0.15)]`}
    >
      <div className="">
        {title === 'Singolo beneficiario' ? (
          <SingleImage
            className={`w-[40px] h-[48px] ${isActive ? 'fill-indigo_50' : 'fill-gray_base'} `}
          />
        ) : (
          <FamilyImage className="w-[40px] h-[48px] fill-gray-800" />
        )}
      </div>
      <div className="font-inter font-medium text-[18px] tracking-[0px] leading-[28px] text-gray_base">
        {title}
      </div>
    </div>
  );
}

export default TabBeneficiary;
