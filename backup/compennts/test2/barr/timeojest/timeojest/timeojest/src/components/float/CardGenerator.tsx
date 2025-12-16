import React from "react";
import UserInfo from "./UserInfo";
import { CardGeneratorProps } from "@/interfaces/float/dashboard/CardGeneratorProps";

export function CardGenerator(props: CardGeneratorProps) {
  const { title, type, peopleArray } = props;
  return (
    <div className="px-[20px] pt-[20px] bg-white rounded-[4px] border-[1px] border-gray100 shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100">
      <h2 className="mb-[20px] font-semibold text-[20px] leading-[12px] tracking-[-1px] text-gray500">
        {title}
      </h2>
      <div className=" flex items-center gap-[20px]">
        <span className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray400">
          {type}
        </span>
        <div className="border-b-[1px] border-dashed border-gray100 flex-grow-[1]"></div>
      </div>

      {peopleArray &&
        peopleArray.map((item, i) => (
          <UserInfo
            key={i}
            name={item.name}
            role={item.job_title}
            imageSrc={item.avatar_file}
          />
        ))}
    </div>
  );
}

export default CardGenerator;
