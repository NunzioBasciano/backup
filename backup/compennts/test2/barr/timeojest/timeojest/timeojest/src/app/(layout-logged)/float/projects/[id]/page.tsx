"use client";
import { fetchLoggedTimes } from "@/action/float/logged-times/fetchLoggedTimes";
import { fetchPeople } from "@/action/float/people/fetchPeople";
import { fetchPhases } from "@/action/float/phases/fetchPhases";
import { fetchProject } from "@/action/float/projects/fetchProject";
import { PROJECT_ID } from "@/app/common/constant";
import { POSTMESSAGE } from "@/app/common/event";
import { optionMonthSelect } from "@/app/common/optionMonthSelect";
import TableReportProject from "@/components/float/TableReportProject";
import { PageTitleUpdater } from "@/components/PageTitlteUpdater";
import { formattedDate } from "@/function/formatteDate";
import { getCurrentMonth } from "@/function/getCurrentMonth";
import { getCurrentYear } from "@/function/getCurrentYear";
import { getLastDayOfMonth } from "@/function/getLastDayOfMonth";
import { PersonProps } from "@/interfaces/float/people/PersonProps";
import { PhaseProps } from "@/interfaces/float/phases/phaseProps";
import { ProjectPhaseProps } from "@/interfaces/float/projects/ProjectPhaseProps";
import { ProjectProps } from "@/interfaces/float/projects/ProjectProps";
import { loggedArrayProps } from "@/interfaces/float/projects/TableReportProjectProps";
import { ConfigProvider, DatePicker, Select, Space } from "antd";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

// mm gg yy

const { RangePicker } = DatePicker;
const currentYear = getCurrentYear();
const currentMonth = getCurrentMonth();
const lastDay = getLastDayOfMonth(currentMonth);

export default function ReportsProjectsDetailPage() {
  const [project, setProject] = useState<ProjectPhaseProps | null>(null);
  const [year, setYear] = useState<string>(getCurrentYear());
  const [date, setDate] = useState<string[]>([
    `01/01/${year}`,
    `${currentMonth}/${lastDay}/${year}`,
  ]);
  const [logged, setLogged] = useState<loggedArrayProps[] | null>(null);
  const [total, setTotal] = useState<number>(0);

  const projectId = useParams();

  useEffect(() => {
    const getData = async () => {
      if (projectId && projectId.id) {
        const phases: PhaseProps[] = await fetchPhases();

        const project: ProjectProps = await fetchProject(String(projectId.id));
        let phaseBudgetTotal = 0;

        if (project?.budget_per_phase === 1) {
          const projectPhases = phases.filter(
            (el) => el.project_id === Number(projectId.id)
          );
          phaseBudgetTotal = projectPhases.reduce((acc, phase) => {
            return acc + Number(phase.budget_total);
          }, 0);
        }
        setProject({
          ...project,
          phaseBudgetTotal,
        });
      }
    };
    getData();
  }, []);

  useEffect(() => {
    const getData = async () => {
      const phases: PhaseProps[] = await fetchPhases();
      const people: PersonProps[] = await fetchPeople();
      const loggedTimes = await fetchLoggedTimes(undefined, date[0], date[1]);
      const loggedTimesOfProject = loggedTimes?.filter(
        (el) => el.project_id === Number(projectId.id)
      );

      const data = loggedTimesOfProject?.map((item) => {
        const name = people.find((el) => el.people_id === item.people_id)?.name;
        const phaseName = phases.find(
          (el) => el.phase_id === item.phase_id
        )?.name;
        const projectTeam = project?.project_team;

        let hourlyRate =
          project?.non_billable === 0
            ? Number(
                projectTeam?.find((el) => el.people_id === item.people_id)
                  ?.hourly_rate
              )
            : people.find((el) => el.people_id === item.people_id)
                ?.default_hourly_rate;

        return {
          ...item,
          name,
          hourlyRate,
          phaseName,
        };
      });

      if (data) {
        const dataSorted = data.sort(function (a, b) {
          return Number(new Date(b.date)) - Number(new Date(a.date));
        });
        setLogged(dataSorted);

        const totalLogged = data?.reduce(function (x, y) {
          return x + y.hours * Number(y.hourlyRate);
        }, 0);
        if (!isNaN(totalLogged)) {
          setTotal(totalLogged);
        }
      }
      const handleEvent = async (event: any) => {
        if (event.data.type === POSTMESSAGE.YEAR) {
          setYear(event.data.value);
          const firstDate = date[0].split("/");
          const secondDate = date[1].split("/");

          const firstResult =
            firstDate[0] + "/" + firstDate[1] + "/" + event.data.value;
          const secondResult =
            secondDate[0] + "/" + secondDate[1] + "/" + event.data.value;

          setDate([firstResult, secondResult]);
        }
      };

      window.addEventListener("message", handleEvent);
      return () => {
        window.removeEventListener("message", handleEvent);
      };
    };
    getData();
  }, [date, project, year]);

  return (
    <div className="">
      <PageTitleUpdater title={(project && project.name) || ""} />
      <div className="flex items-center justify-between  mb-[40px]">
        <h2 className="text-[20px] font-semibold leading-[28px] text-black ">
          {PROJECT_ID.RANGE} {date[0]} - {date[1]}
        </h2>
        <div className="flex gap-[20px]">
          {/*           <ConfigProvider
            theme={{
              token: {
                colorText: "#8F8F8F",
              },
            }}
          >
            <Space>
              <Select
                style={{ width: 200 }}
                defaultValue="Status"
                onChange={(value) => setStatus(Number(value))}
                options={[
                  { value: 0, label: "Logged vs Scheduled" },
                  { value: 1, label: "Past logged + Future scheduled" },
                  { value: 2, label: "logged" },
                  { value: 3, label: "Scheduled" },
                ]}
              />
            </Space>
          </ConfigProvider> */}
          <ConfigProvider
            theme={{
              token: {
                colorText: "#8F8F8F",
              },
            }}
          >
            <Space>
              <Select
                style={{ width: 200 }}
                defaultValue="Seleziona mese"
                onChange={(value1) => {
                  const formattedDates = value1.split("-").map((el) => {
                    const [day, month] = el.split("/");
                    return `${day}/${month}/${year}`;
                  });

                  setDate(formattedDates);
                }}
                options={optionMonthSelect}
              />
            </Space>
          </ConfigProvider>

          <Space direction="vertical" size={12}>
            <RangePicker
              onChange={(_, dateStrings) => {
                setDate(formattedDate(dateStrings));
              }}
            />
          </Space>
        </div>
      </div>

      <TableReportProject
        loggedArray={logged}
        projectInfo={project}
        totalLogged={total}
      />
    </div>
  );
}
