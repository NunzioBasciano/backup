import Image from 'next/image';
import React from 'react';

interface StatusCardProps {
  imageLink: string;
  label: string;
  createDate: string;
  isComplited?: boolean;
  operatorName?: string;
}

function StatusCard(props: StatusCardProps) {
  const { imageLink, label, createDate, isComplited, operatorName } = props;
  return (
    <div className="w-full h-full px-[80px] flex items-center justify-center font-inter font-normal border-[1px] border-lavender_base bg-lavender_10 shadow-[0_4px_12px_0_rgba(149,148,148,0.15)]">
      {/* prima riga */}
      <div className="">
        <div className="flex items-center justify-center">
          <Image
            alt={`login image`}
            width={180}
            height={180}
            /*        src="/auth/login.svg" */
            src={imageLink}
            priority={true}
          />
        </div>
        <div className="font-inter font-normal text-[18px] leading-[28px] tracking-[0px] text-center text-indigo_50">
          {label + ' ' + createDate}
          {isComplited && (
            <div className="">dall&apos;operatore {operatorName}</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StatusCard;
