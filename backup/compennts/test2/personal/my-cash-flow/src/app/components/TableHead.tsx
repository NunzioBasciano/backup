import React from "react";

interface TableHeadProps {
  headerColumn: LabelProps[];
}

interface LabelProps {
  label: string;
  width?: string;
}
function TableHead(props: TableHeadProps) {
  const { headerColumn } = props;
  return (
    <thead>
      <tr className="border-b-['#E2E2E2'] border-b-[0.5px] font-inter font-medium text-[12px] leading-[100%] tracking-[0px] uppercase text-gray-500 ">
        {headerColumn &&
          headerColumn.map((item, i) => (
            <td
              key={i}
              className={`py-[10px] ${item.width ? item.width : "w-[18.27%]"}`}
            >
              {item.label}
            </td>
          ))}
      </tr>
    </thead>
  );
}

export default TableHead;
