import React, { ReactNode } from 'react';
interface DetailCardBoxProps {
  children: ReactNode;
}
function DetailCardBox(props: DetailCardBoxProps) {
  const { children } = props;
  return (
    <div className="px-[10px] mb-[20px] border-[1px] border-gray_10 bg-[#F7F7F7]">
      {children}
    </div>
  );
}

export default DetailCardBox;
