import { UserInfoProps } from "@/interfaces/float/dashboard/UserInfo";
import Image from "next/image";
import React from "react";

function UserInfo(props: UserInfoProps) {
  const { name, role, imageSrc } = props;
  return (
    <div className="flex gap-[10px] mb-[20px] mt-[20px]">
      <Image
        className="rounded-[8px] flex-shrink-0"
        alt={`${name} image`}
        width={40}
        height={40}
        src={imageSrc ? imageSrc : "/placeholder.png"}
        priority={true}
      />
      <div className="flex flex-col justify-center gap-[6px]">
        <h3 className="font-semibold text-[20px] leading-[20px] tracking-[-1px] text-gray500">
          {name}
        </h3>
        <h4 className="font-normal text-[14px] leading-[14px] tracking-[0%] text-gray400">
          {role ? role : ""}
        </h4>
      </div>
    </div>
  );
}

export default UserInfo;
