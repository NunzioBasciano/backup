import { TableHeadProps } from '@/types/logged/tableHead';
import React from 'react';

function TableHead(props: TableHeadProps) {
  const { headerColumn } = props;
  return (
    <thead>
      <tr className="border-b-['#E2E2E2'] border-b-[1px]  font-inter font-medium text-[12px] leading-[100%] tracking-[0px] uppercase text-gray_40 ">
        {headerColumn &&
          headerColumn.map((item, i) => (
            <td
              key={i}
              className={`py-[10px] ${item.width ? item.width : 'w-[18.27%]'}`}
            >
              {item.label}
            </td>
          ))}
      </tr>
    </thead>
  );
}

export default TableHead;
