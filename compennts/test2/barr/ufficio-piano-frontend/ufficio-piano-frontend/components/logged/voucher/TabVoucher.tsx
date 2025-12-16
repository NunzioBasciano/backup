import React from 'react';

interface TabVoucherProps {
  voucherLength: number;
  label: string;
  isActive: Boolean;
}

function TabVoucher(props: TabVoucherProps) {
  const { voucherLength, label, isActive } = props;
  return (
    <div className="w-[120px] flex">
      <div
        className={`font-inter leading-[100%] tracking-[0px] ${isActive ? 'border-b-[1px] border-b-indigo_base' : ''}`}
      >
        <div className="flex gap-[6px] items-center py-[10px]">
          <div className="bg-lavender_20 px-[4px] py-[2px] text-[14px] text-indigo_base font-normal">
            {voucherLength}
          </div>
          <div className="text-[12px] font-medium text-gray_40">{label}</div>
        </div>
      </div>
    </div>
  );
}

export default TabVoucher;
