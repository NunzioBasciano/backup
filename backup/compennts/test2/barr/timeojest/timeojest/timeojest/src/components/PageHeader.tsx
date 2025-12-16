"use client";
import React, { useEffect, useState } from "react";
import { Select } from "antd";
import { getCurrentYear } from "@/function/getCurrentYear";
import { updateYearSelect } from "@/function/updateYearSelect";
import { selectYearValue } from "@/app/common/selectYearValue";
import { POSTMESSAGE } from "@/app/common/event";
import { usePathname, useRouter } from "next/navigation";
import { useAppContext } from "@/context";

interface PageHeaderProps {
  title: string;
}

function PageHeader(props: PageHeaderProps) {
  const { titleContext } = useAppContext();
  const { title } = props;
  const [isProjects, setIsProjects] = useState(false);
  const pathname = usePathname();
  const [year, setYear] = useState<number>(Number(getCurrentYear()));

  useEffect(() => {
    pathname.includes("projects") ? setIsProjects(true) : setIsProjects(false);
    pathname.includes("notion") ? setIsProjects(true) : setIsProjects(false);
    const thisYear = Number(getCurrentYear());
    setYear(thisYear);
  }, [pathname]);

  return (
    <div className="h-[70px] flex items-center justify-between px-[40px] bg-white border-b border-gray100">
      <h1 className="text-[20px] text-black font-semibold leading-[28px]">
        {title || titleContext}
      </h1>
      {!isProjects && (
        <Select
          value={year}
          style={{ width: 120 }}
          onChange={(value) => {
            window.postMessage(
              {
                type: POSTMESSAGE.YEAR,
                value,
              },
              "*"
            );
            setYear(Number(value));
          }}
          options={updateYearSelect(selectYearValue, year)}
        />
      )}
    </div>
  );
}

export default PageHeader;
