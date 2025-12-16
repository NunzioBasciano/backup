"use client";
import { euro } from "@/function/formattValueToEuro";
import { mainProject } from "@/function/getMainProject";
import { sumValueOfArray } from "@/function/sumValueOfArray";
import { LoggedTimeItemProps } from "@/interfaces/float/logged/LoggedTimeItemProps";
import Image from "next/image";
import FaceImage from "../images/FaceImage";
import EuroSymbol from "../images/EuroSymbol";
import { LOGGED_TIME_ITEM } from "@/app/common/constant";
import { useEffect, useState } from "react";

export function LoggedTimeItem(props: LoggedTimeItemProps) {
  const {
    id,
    name,
    default_hourly_rate,
    timeOff,
    tasks,
    workableHours,
    userImage,
    role,
    personType,
    workableDays,
    costRate,
  } = props;

  const [mainProjectTask, setMainProjectTask] = useState<any | null>(null);

  const tasksFlat = tasks?.flatMap((el) =>
    // Se l'elemento ha già task_meta_id → lo lascio così
    "task_meta_id" in el
      ? [el]
      : // Altrimenti è un oggetto con più sotto-task → prendo i values
        Object.values(el)
  );

  useEffect(() => {
    if (tasksFlat) {
      const main = mainProject(tasksFlat);
      setMainProjectTask(main);
    }
  }, [tasks]);

  return (
    <>
      {name && (
        <div
          key={id}
          className="px-[20px] pt-[20px] pb-[20px] bg-white rounded-[4px] border-[1px] border-gray100 shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100"
        >
          <div className="mb-[10px]">
            <div className="flex gap-[10px] mb-[6px]">
              <Image
                className="rounded-[8px] flex-shrink-0"
                alt={`${name} image`}
                width={40}
                height={40}
                src={userImage !== "/" ? userImage : "/placeholder.png"}
                priority={true}
              />
              <div className="flex flex-col justify-center gap-[6px]">
                <h3 className="font-semibold text-[20px] leading-[20px] tracking-[-1px] text-gray500">
                  {name}
                </h3>
                <h4 className="font-normal text-[14px] leading-[14px] tracking-[0%] text-gray400">
                  {role}
                </h4>
              </div>
            </div>

            <div className="pb-[16px] flex gap-[16px] justify-between border-b-[1px] border-dashed border-gray100">
              <div className="flex items-center gap-[6px] ">
                <FaceImage />
                <span className="font-normal text-[14px] leading-[20px] tracking-[0%] text-gray600">
                  {personType === 1
                    ? "Employee"
                    : personType === 2
                    ? "Contractor"
                    : "Placeholder"}
                </span>
                <EuroSymbol />
                <span className="font-normal text-[14px] leading-[20px] tracking-[0%] text-gray600">
                  {Number(costRate).toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-[6px] font-normal text-[14px] leading-[20px] tracking-[0%] text-gray600">
                <span className=""></span>
                <span className="">
                  {/* working progr */}
                  {LOGGED_TIME_ITEM.ORE_} {workableHours} /{" "}
                  {LOGGED_TIME_ITEM.GIORNI} {workableDays}
                </span>
              </div>
            </div>
          </div>

          {/* CONNTAINER TIME OFF E PROJECTS */}
          <div className="">
            {timeOff !== null && (
              <div className="flex justify-between mb-[10px]">
                <div className="px-[10px] border-l-2 border-[#D9D9D9]">
                  <h4 className="font-normal text-[14px] leading-[18px] tracking-[0%] text-gray600 ">
                    {LOGGED_TIME_ITEM.TIME_OFF}
                  </h4>
                  <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400 ">
                    {LOGGED_TIME_ITEM.ORE}
                    {timeOff}
                  </p>
                </div>
                <div className="">
                  <span className="font-ibm font-normal text-[14px] leading-[18px] tracking-[0%] text-gray-600 ">
                    {euro(Number(timeOff) * Number(default_hourly_rate))}
                  </span>
                </div>
              </div>
            )}

            {/* working */}
            {mainProjectTask &&
              tasksFlat &&
              sumValueOfArray(tasksFlat) + timeOff > workableHours && (
                <div
                  key={mainProjectTask.projectId}
                  className="flex justify-between mb-[10px] "
                  style={
                    sumValueOfArray(tasksFlat) + timeOff > workableHours
                      ? { opacity: 0.3 }
                      : { opacity: 1 }
                  }
                >
                  <div
                    className="px-[10px] border-l-2 border-[#D9D9D9]"
                    style={
                      mainProjectTask.color
                        ? { borderLeftColor: `#${mainProjectTask.color}` }
                        : undefined
                    }
                  >
                    <h4 className="font-normal text-[14px] leading-[18px] tracking-[0%] ">
                      {mainProjectTask.projectName}
                    </h4>
                    <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400 ">
                      {mainProjectTask.projectTask}
                    </p>
                    <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400 ">
                      {LOGGED_TIME_ITEM.ORE}
                      {mainProjectTask.hourPerTask}
                    </p>
                  </div>
                  <div className="">
                    <span className="font-ibm font-normal text-[14px] leading-[18px] tracking-[0%] text-gray-600">
                      {euro(
                        Number(mainProjectTask.hourPerTask) *
                          Number(default_hourly_rate)
                      )}{" "}
                    </span>
                  </div>
                </div>
              )}

            {tasksFlat && sumValueOfArray(tasksFlat) + timeOff > workableHours
              ? (() => {
                  const filteredTask = tasksFlat.filter(
                    (el) => el.projectId !== mainProjectTask?.projectId
                  );
                  return filteredTask.map((item, i) => (
                    <div
                      key={item.projectId}
                      className="flex justify-between mb-[10px]"
                    >
                      <div
                        className="px-[10px] border-l-2 border-[#D9D9D9]"
                        style={
                          item.color
                            ? { borderLeftColor: `#${item.color}` }
                            : undefined
                        }
                      >
                        <h4 className="font-normal text-[14px] leading-[18px] tracking-[0%] text-gray600 ">
                          {item.projectName}
                        </h4>
                        <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400 ">
                          {item.projectTask}
                        </p>
                        <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400 ">
                          {LOGGED_TIME_ITEM.ORE}
                          {item.hourPerTask}
                        </p>
                      </div>
                      <div className="">
                        <span className="font-ibm font-normal text-[14px] leading-[18px] tracking-[0%] text-gray-600">
                          {euro(
                            Number(item.hourPerTask) *
                              Number(default_hourly_rate)
                          )}{" "}
                        </span>
                      </div>
                    </div>
                  ));
                })()
              : tasksFlat?.map((item, i) => {
                  return (
                    <div key={i} className="flex justify-between mb-[10px] ">
                      <div
                        className="px-[10px] border-l-2 border-[#D9D9D9]"
                        style={
                          item.color
                            ? { borderLeftColor: `#${item.color}` }
                            : undefined
                        }
                      >
                        <h4 className="font-normal text-[14px] leading-[18px] tracking-[0%] text-gray600 ">
                          {item.projectName}
                        </h4>
                        <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400 ">
                          {item.projectTask}
                        </p>
                        <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400 ">
                          {LOGGED_TIME_ITEM.ORE}
                          {item.hourPerTask}
                        </p>
                      </div>
                      <div className="">
                        <span className="font-ibm font-normal text-[14px] leading-[18px] tracking-[0%] text-gray-600">
                          {euro(
                            Number(item.hourPerTask) *
                              Number(default_hourly_rate)
                          )}{" "}
                        </span>
                      </div>
                    </div>
                  );
                })}

            {/* CONTAINER TOTAL */}
            <div className="pt-[10px] pb-[10px] border-t-[1px]   border-dashed border-gray100 flex justify-between">
              <div className="border-l-2 border-[#D9D9D9] px-[10px]">
                <h4 className="font-semibold text-[14px] leading-[18px] tracking-[0%] text-gray600">
                  {LOGGED_TIME_ITEM.TOTALE}
                </h4>
              </div>
              <span className="font-ibm font-semibold text-[14px] leading-[18px] tracking-[0%] text-gray600">
                {LOGGED_TIME_ITEM.ORE}
                {tasksFlat ? sumValueOfArray(tasksFlat) + timeOff : 0}
              </span>
            </div>
          </div>

          {/* CONTAINER EXTRA */}
          {tasksFlat &&
            sumValueOfArray(tasksFlat) + timeOff > workableHours && (
              <div className="py-[10px] flex justify-between font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray400 border-t-[1px] border-dashed border-gray100">
                <span className="">{LOGGED_TIME_ITEM.RICALCOLO_PROGETTO}</span>
                <span className="">
                  {LOGGED_TIME_ITEM.EXTRA}
                  {sumValueOfArray(tasksFlat) + timeOff > workableHours
                    ? `+${sumValueOfArray(tasksFlat) + timeOff - workableHours}`
                    : sumValueOfArray(tasksFlat)}
                </span>
              </div>
            )}

          {/* CONTAINER RECALCULATE */}

          {tasksFlat &&
            sumValueOfArray(tasksFlat) + timeOff > workableHours && (
              <div
                className="flex justify-between border-l-2 border-[#D9D9D9] "
                style={
                  mainProject(tasksFlat).color
                    ? { borderLeftColor: `#${mainProject(tasksFlat).color}` }
                    : undefined
                }
                /* font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray400 */
              >
                <div className="px-[10px]">
                  <h4 className="font-normal text-[14px] leading-[18px] tracking-[0%] text-gray600">
                    {mainProject(tasksFlat)?.projectName}
                  </h4>
                  <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400">
                    {mainProject(tasksFlat)?.projectTask}
                  </p>
                  <p className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0%] text-gray-400">
                    ORE{" "}
                    {mainProject(tasksFlat)!.hourPerTask -
                      (sumValueOfArray(tasksFlat) + timeOff - workableHours)}
                  </p>
                </div>
                <span className="font-ibm font-normal text-[14px] leading-[18px] tracking-[0%] text-gray-600">
                  {euro(
                    (mainProject(tasksFlat)!.hourPerTask -
                      (sumValueOfArray(tasksFlat) + timeOff - workableHours)) *
                      Number(default_hourly_rate)
                  )}
                </span>
              </div>
            )}
        </div>
      )}
    </>
  );
}

export default LoggedTimeItem;
