import React from 'react';

function ButtonMinus({ onclick }: { onclick: (e: any) => void }) {
  return (
    <div
      onClick={onclick}
      className="absolute bg-lavender_10 top-[20px] right-[-35px] w-[24px] h-[24px] border-[1px] border-lavender_base  flex justify-center items-center hover:cursor-pointer"
    >
      <div className="w-[13px] h-[1.5px] bg-indigo_40"></div>
    </div>
  );
}

export default ButtonMinus;
