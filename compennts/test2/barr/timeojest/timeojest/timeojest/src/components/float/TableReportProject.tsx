"use client";
import { TABLE_REPORT_PROJECT } from "@/app/common/constant";
import { dateString } from "@/function/dateString";
import { euro } from "@/function/formattValueToEuro";
import {
  loggedArrayProps,
  TableReportProjectProps,
} from "@/interfaces/float/projects/TableReportProjectProps";
import React, { useEffect, useState } from "react";
import { Select, SelectProps } from "antd";
import { createOptions, reduceArray } from "@/function/reduceArray";

export default function TableReportProject(props: TableReportProjectProps) {
  const { loggedArray, projectInfo, totalLogged } = props;
  const [filteredData, setFilteredData] = useState<loggedArrayProps[] | null>(
    loggedArray
  );
  const [isActive, setIsActive] = useState(false);
  const [filters, setFilters] = useState<{
    task: string | null;
    people: string | null;
  }>({
    task: null,
    people: null,
  });

  const taskForSelect = reduceArray(loggedArray, "task_name");
  const peopleForSelect = reduceArray(loggedArray, "name");

  const tasks = createOptions(taskForSelect, "task_name");
  const people = createOptions(peopleForSelect, "name");

  const handleFilterChange = (key: "task" | "people", value: string | null) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const selectPropsTask: SelectProps = {
    value: filters.task,
    onChange: (value) => handleFilterChange("task", value),
  };

  const selectPropsPeople: SelectProps = {
    value: filters.people,
    onChange: (value) => handleFilterChange("people", value),
  };

  useEffect(() => {
    let filteredLogged: loggedArrayProps[] | undefined = [];
    const { task, people } = filters;

    if (task === null && people === null) {
      setIsActive(false);
      setFilteredData(loggedArray);
      return;
    }

    filteredLogged = loggedArray?.filter(
      (el) =>
        (task ? el.task_name === task : true) &&
        (people ? el.name === people : true)
    );

    if (filteredLogged !== undefined) {
      setIsActive(true);
      setFilteredData(filteredLogged);
    }
  }, [filters, loggedArray]);

  const resetFilter = () => {
    setFilters({ task: null, people: null });
  };

  return (
    <>
      {projectInfo && (
        <div className="">
          <div className=" flex justify-between gap-[20px] font-normal text-[14px] leading-[18px] tracking-[0] mb-[20px]">
            <div className="bg-white  p-[20px] border-[1px] border-gray100  shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100 rounded-[4px] w-full">
              <h3>{TABLE_REPORT_PROJECT.PROJECT_BUDGET}</h3>
              <p className="font-ibm font-semibold text-[24px] leading-[32px] tracking-[0] text-gray600 mt-[10px]">
                {projectInfo?.phaseBudgetTotal &&
                projectInfo?.phaseBudgetTotal !== 0
                  ? euro(Number(projectInfo?.phaseBudgetTotal))
                  : projectInfo?.budget_total
                  ? euro(projectInfo?.budget_total)
                  : TABLE_REPORT_PROJECT.NO_BUDGET}
              </p>
            </div>

            {projectInfo?.phaseBudgetTotal === 0 ? (
              <div className="bg-white p-[20px] border-[1px] border-gray100  shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100 rounded-[4px] w-full">
                <h3>{TABLE_REPORT_PROJECT.LOGGED}</h3>
                <p className="font-ibm font-semibold text-[24px] leading-[32px] tracking-[0] text-gray600 mt-[10px]">
                  {euro(Number(totalLogged))}
                </p>
              </div>
            ) : (
              <>
                <div className="bg-white p-[20px] border-[1px] border-gray100  shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100 rounded-[4px] w-full">
                  <h3>{TABLE_REPORT_PROJECT.BILLABLE_FEE}</h3>
                  <p className="font-ibm font-semibold text-[24px] leading-[32px] tracking-[0] text-gray600 mt-[10px]">
                    {euro(Number(totalLogged))}
                  </p>
                </div>
                <div className="bg-white p-[20px] border-[1px] border-gray100  shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100 rounded-[4px] w-full">
                  <h3>{TABLE_REPORT_PROJECT.BUDGET_REMAINING}</h3>
                  <p className="font-ibm font-semibold text-[24px] leading-[32px] tracking-[0] text-gray600 mt-[10px]">
                    {euro(
                      Number(projectInfo?.phaseBudgetTotal) -
                        Number(totalLogged)
                    )}
                  </p>
                </div>
              </>
            )}
          </div>

          <section className="bg-white shadow-[0px_4px_12px_0px_var(--tw-shadow-color)] shadow-gray100 rounded-[4px] p-[20px]">
            <div className="flex items-center justify-between mb-[20px]">
              <h4 className="font-semibold text-[22px] tracking-[-1px] text-gray500 ">
                {TABLE_REPORT_PROJECT.TIME_TRACKING}
              </h4>

              <span className="flex gap-[10px]">
                <button
                  className="rounded-[8px] bg-white border-[1px] border-[#d9d9d9] px-3 text-[#1f1f1f] font-normal text-[14px] hover:border-[#4096ff]"
                  onClick={resetFilter}
                >
                  {TABLE_REPORT_PROJECT.RESET_FILTER}
                </button>
                {peopleForSelect && (
                  <Select
                    style={{ width: 200 }}
                    placeholder="Seleziona People"
                    options={people}
                    {...selectPropsPeople}
                  />
                )}
                {taskForSelect && (
                  <Select
                    style={{ width: 200 }}
                    placeholder="Seleziona Task"
                    options={tasks}
                    {...selectPropsTask}
                  />
                )}
              </span>
            </div>

            <table className="w-full table-fixed">
              <thead>
                <tr className="font-ibm font-normal text-[12px] leading-[16px] tracking-[0] text-gray400 border-b-[20px] border-white">
                  <td className="w-[10%]">{TABLE_REPORT_PROJECT.DATA}</td>
                  {projectInfo?.phaseBudgetTotal !== 0 && (
                    <td className="w-[8%]">{TABLE_REPORT_PROJECT.PHASE}</td>
                  )}
                  <td className="w-[14%]">{TABLE_REPORT_PROJECT.TASK}</td>
                  <td className="w-[12%]">{TABLE_REPORT_PROJECT.PERSON}</td>
                  <td className="w-[30%]">{TABLE_REPORT_PROJECT.NOTES}</td>
                  <td className="w-[6%] text-right">
                    {TABLE_REPORT_PROJECT.FEE}
                  </td>
                  <td className="uppercase w-[5%] text-right">
                    {TABLE_REPORT_PROJECT.LOGGED}
                  </td>
                </tr>
              </thead>
              <tbody>
                {filteredData !== null &&
                  filteredData.map((item, i) => (
                    <tr
                      key={i}
                      className="font-normal text-[14px] leading-[18px] tracking-[0] text-gray600 border-b-[10px] border-white"
                    >
                      <td>{dateString(item.date)}</td>
                      {projectInfo?.phaseBudgetTotal !== 0 && (
                        <td>{item.phaseName}</td>
                      )}
                      <td>{item.task_name}</td>
                      <td>{item.name}</td>
                      <td className="pr-[25px] text-justify">
                        {item.notes === "" ? "-" : item.notes}
                      </td>
                      <td className=" text-right">
                        {euro(
                          item.hourlyRate && item.hours
                            ? Number(item.hourlyRate) * item.hours
                            : 0
                        )}
                      </td>
                      <td className=" text-right">{item.hours}</td>
                    </tr>
                  ))}
              </tbody>
              {isActive && filteredData !== null && (
                <tfoot className="border-t-[1px] border-dashed border-gray100 ">
                  <tr>
                    <td className=" ">Totale</td>
                    {projectInfo?.phaseBudgetTotal !== 0 && <td></td>}
                    <td></td>
                    <td></td>
                    <td></td>

                    <td className="text-right">
                      {euro(
                        filteredData.reduce((acc, curr) => {
                          const item = curr.hours * Number(curr.hourlyRate);
                          acc = acc + item;
                          return acc;
                        }, 0)
                      )}
                    </td>
                    <td className="text-right">
                      {filteredData.reduce((acc, curr) => {
                        acc = acc + curr.hours;
                        return acc;
                      }, 0)}
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </section>
        </div>
      )}
    </>
  );
}
