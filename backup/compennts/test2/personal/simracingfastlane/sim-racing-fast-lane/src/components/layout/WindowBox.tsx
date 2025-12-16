import React from "react";

interface WindowBoxProps {
  children: React.ReactNode;
}

function WindowBox(props: WindowBoxProps) {
  const { children } = props;
  return (
    <div className="bg-brand-black p-[16px] md:py-[4.444vw] md:px-[8.333vw]  min-h-[calc(100dvh-56px-109px)]">
      {children}
    </div>
  );
}

export default WindowBox;
