import React from 'react';
import Label from '../users/Label';
import DataField from '../DataField';

interface DetailCardRowProps {
  label_1: string;
  value_1: string;
  label_2?: string;
  value_2?: string;
  isBordered?: boolean;
}

function DetailCardRow(props: DetailCardRowProps) {
  const { label_1, value_1, label_2, value_2, isBordered } = props;
  return (
    <div
      className={`flex gap-[10px] pb-[10px] mt-[10px] ${isBordered ? 'border-b-[1px] border-gray_10' : ''}`}
    >
      <div className={`${label_2 ? 'w-1/2' : ''}`}>
        <Label text={label_1} />
        <DataField text={value_1} />
      </div>
      {label_2 && value_2 && (
        <div className="">
          <Label text={label_2} />
          <DataField text={value_2} />
        </div>
      )}
    </div>
  );
}

export default DetailCardRow;
