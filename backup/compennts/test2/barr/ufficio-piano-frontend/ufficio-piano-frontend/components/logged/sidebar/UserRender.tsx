'use client';
import { useFetchDomains } from '@/helpers/domains';
import React from 'react';

interface UserRenderProps {
  level_id: number;
  name: string;
  municipalityName?: string;
}

function UserRender(props: UserRenderProps) {
  const { level_id, name, municipalityName } = props;
  return (
    <div className=" mb-[30px] border-b-indigo_20 border-b-[1px] pb-[10px] flex flex-col gap-[4px]">
      <div className="font-grotesk font-medium text-indigo_100 text-[24px] leading-[32px] tracking-[-0.5px] flex  items-center">
        {level_id == 1 ? (
          <div className="">{'Ufficio Piano'}</div>
        ) : municipalityName ? (
          <div className="">{municipalityName}</div>
        ) : (
          <div className="h-[40px]"></div>
        )}
      </div>
      <div className="font-inter font-medium text-[16px] text-indigo_base leading-[100%] tracking-[-0.5px] flex items-center gap-[10px]">
        <div className="w-[8px] h-[8px] bg-lavender_base"></div>
        {name !== ' ' ? (
          <div className="">{name}</div>
        ) : (
          <div className=""></div>
        )}
      </div>
    </div>
  );
}

export default UserRender;
