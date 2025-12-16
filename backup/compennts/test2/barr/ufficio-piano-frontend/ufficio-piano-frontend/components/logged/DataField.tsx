import React from 'react';
export interface DataFieldprops {
  text: string;
}

function DataField(props: DataFieldprops) {
  const { text } = props;
  return (
    <div
      className={`font-inter font-normal text-[14px] leading-[100%] tracking-[0px] text-gray_100 `}
    >
      {text}
    </div>
  );
}

export default DataField;
