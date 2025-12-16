import React from 'react';
import Heading from '../Heading';
import { TabProps } from '@/types/logged/users/tab';
import { TAB } from '@/constants/tab';

function Tab(props: TabProps) {
  const { title, isActive, activeUsers } = props;
  return (
    <div
      className={`${isActive ? 'bg-lavender_10' : 'bg-white'} w-full border-[1px] border-gray_10 `}
    >
      <div className="px-[20px] py-[10px] border-b-[1px] border-gray_10">
        <Heading type="h2" title={title} />
      </div>
      <div className="p-[20px] flex flex-col gap-[4px]">
        <p className="font-inter font-normal text-[12px] text-indigo_base leading-[20px] tracking-[0px]">
          {TAB.ACTIVE_USERS}
        </p>
        <span className="font-inter font-normal text-[26px] text-indigo_100 leading-[100%] tracking-[0px]">
          {activeUsers}
        </span>
      </div>
    </div>
  );
}

export default Tab;
