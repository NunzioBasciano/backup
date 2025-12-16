"use client";
import { fetchLoggedTimes } from "@/action/float/logged-times/fetchLoggedTimes";
import { fetchPeople } from "@/action/float/people/fetchPeople";
import { fetchProjects } from "@/action/float/projects/fetchProjects";
import { POSTMESSAGE } from "@/app/common/event";
import { getCurrentMonth } from "@/function/getCurrentMonth";
import { PersonProps } from "@/interfaces/float/people/PersonProps";
import { ProjectProps } from "@/interfaces/float/projects/ProjectProps";
import { useEffect, useState } from "react";
import { getCurrentYear } from "@/function/getCurrentYear";
import { getLastDayOfMonth } from "@/function/getLastDayOfMonth";
import { createDate } from "@/function/createDate";
import { LoggedTimeProps } from "@/interfaces/float/logged-times/LoggedTimeProps";
import { TimeoffProps } from "@/interfaces/float/timeOffs/TimeOffProps";
import { fetchTimeOffs } from "@/action/float/time-off/fetchTimeOffs";
import { calculateDaysBetweenWithoutHoliday } from "@/function/calculateDaysBetweenWithoutHolidays";
import LoggedTimeItem from "@/components/float/LoggedItem";
import { FormattedDataProps } from "@/interfaces/float/logged/FormattedDataProps";
import { getMonthString } from "@/function/getMonthString";
import { LOGGED } from "@/app/common/constant";
import { getTimeOffHours } from "@/function/getTimeOffHours";
import { Select } from "antd";
import { selectMonthValue } from "@/app/common/selectMonthValue";
import { getEasterNumer } from "@/function/getEasterMonday";

const currentMonth = getCurrentMonth();

// default value for start_date and end_date
const defaultStart = createDate("01", getCurrentMonth(), getCurrentYear());
const defaultEnd = createDate(
  getLastDayOfMonth(getCurrentMonth()),
  getCurrentMonth(),
  getCurrentYear()
);

export default function DashboardLogged() {
  const [year, setYear] = useState(getCurrentYear());
  const [month, setMonth] = useState(getCurrentMonth());
  const [data, setData] = useState<FormattedDataProps[] | null>(null);

  var Holidays = require("date-holidays");
  const [holidays, setHolidays] = useState({});

  useEffect(() => {
    var hd = new Holidays();
    const data = hd._data.holidays;

    const obj = data.IT.days;
    const easterMonday = getEasterNumer();
    obj["09-10"] = {
      _name: "festa patronale",
    };
    obj[easterMonday] = {
      _name: "pasquestta",
    };

    setHolidays(obj);
  });

  useEffect(() => {
    const getData = async () => {
      const people: PersonProps[] = await fetchPeople();

      const filteredPeople: PersonProps[] = people.filter(
        (element) => element.people_type_id === 1
      );
      const projects: ProjectProps[] = await fetchProjects();

      const createArrayTimeLogged = async (
        start_date: string = defaultStart,
        end_date: string = defaultEnd
      ) => {
        const timeOffs: TimeoffProps[] = await fetchTimeOffs(
          start_date,
          end_date
        );
        const workableDays = calculateDaysBetweenWithoutHoliday(
          start_date,
          end_date,
          holidays
        );
        // generate a array which every element represent the user loggedtimes
        const loggedTimes: LoggedTimeProps[][] = await Promise.all(
          filteredPeople.map(async (person) => {
            return (
              (await fetchLoggedTimes(
                String(person.people_id),
                start_date,
                end_date
              )) ?? []
            );
          })
        );

        const results = loggedTimes.map((item: LoggedTimeProps[]) => {
          if (item.length === 0) return null;
          else if (item.length > 0) {
            const person = filteredPeople.find(
              (el) => el.people_id === item[0].people_id
            );

            const weeklyWorkableHours = person?.work_days_hours?.reduce(
              function (x, y) {
                return x + y;
              },
              0
            );
            return {
              person: {
                name: person?.name,
                cost_rate: person?.cost_rate,
                default_hourly_rate: person?.default_hourly_rate,
                noWork: getTimeOffHours(
                  timeOffs.filter((x) => x.people_ids[0] === item[0].people_id)
                ),
                avatar: person?.avatar_file,
                jobTitle: person?.job_title,
                peopleTypeId: person?.people_type_id,
                workableHours:
                  weeklyWorkableHours !== undefined
                    ? calculateDaysBetweenWithoutHoliday(
                        start_date,
                        end_date,
                        holidays,
                        person!.work_days_hours
                      )
                    : (40 / 5) * workableDays,

                workDaysHours: person?.work_days_hours,
                workableDays: workableDays,
              },

              tasks: item.reduce(
                (accumulator: any, currentValue: LoggedTimeProps) => {
                  const projectId = currentValue.project_id;
                  const taskMetaId = currentValue.task_meta_id;

                  // Caso speciale: project_id === 9906092
                  if (projectId === 9906092) {
                    // Se il progetto esiste già, ma devo suddividere per task_meta_id
                    if (!accumulator[projectId]) {
                      accumulator[projectId] = {}; // inizializzo come oggetto di task
                    }

                    if (accumulator[projectId][taskMetaId]) {
                      accumulator[projectId][taskMetaId].hourPerTask +=
                        currentValue.hours;
                    } else {
                      accumulator[projectId][taskMetaId] = {
                        task_meta_id: taskMetaId,
                        projectId: projectId,
                        projectName:
                          projects.find((x) => x.project_id === projectId)
                            ?.name || "",
                        projectTask: currentValue.task_name || "",
                        hourPerTask: currentValue.hours,
                        color: projects.find((x) => x.project_id === projectId)
                          ?.color,
                      };
                    }
                  } else {
                    // Caso normale: raggruppamento solo per project_id
                    if (accumulator[projectId]) {
                      accumulator[projectId].hourPerTask += currentValue.hours;
                    } else {
                      accumulator[projectId] = {
                        task_meta_id: taskMetaId,
                        projectId: projectId,
                        projectName:
                          projects.find((x) => x.project_id === projectId)
                            ?.name || "",
                        projectTask: currentValue.task_name || "",
                        hourPerTask: currentValue.hours,
                        color: projects.find((x) => x.project_id === projectId)
                          ?.color,
                      };
                    }
                  }

                  return accumulator;
                },
                {}
              ),
            };
          }
        });

        return results.filter(Boolean);
      };
      const start_date = createDate("01", getCurrentMonth(), getCurrentYear());
      const end_date = createDate(
        getLastDayOfMonth(month),
        getCurrentMonth(),
        getCurrentYear()
      );
      try {
        const data = await createArrayTimeLogged(start_date, end_date);

        if (data) {
          setData(data as FormattedDataProps[]);
        }
      } catch (error) {}
      const handleEvent = async (event: any) => {
        if (event.data.type === POSTMESSAGE.YEAR) {
          setYear(event.data.value);
          const start = createDate("01", month, event.data.value);
          const end = createDate(
            getLastDayOfMonth(month),
            month,
            event.data.value
          );
          const data = await createArrayTimeLogged(start, end);
          setData(data as FormattedDataProps[]);
        }
        if (event.data.type === POSTMESSAGE.MONTH) {
          setMonth(event.data.value);
          const start = createDate("01", event.data.value, year);
          const end = createDate(
            getLastDayOfMonth(event.data.value),
            event.data.value,
            year
          );
          const data = await createArrayTimeLogged(start, end);
          setData(data as FormattedDataProps[]);
        }
      };
      window.addEventListener("message", handleEvent);
      return () => {
        window.removeEventListener("message", handleEvent);
      };
    };

    getData();
  }, [holidays]);

  return (
    <section>
      <div className="flex justify-between items-center mb-[20px]">
        <h2 className="text-[20px] font-semibold leading-[28px] text-black ">
          {LOGGED.MONTHOF} {getMonthString(month)}
        </h2>
        <Select
          className=""
          defaultValue={selectMonthValue.find(
            (element) => element.value === currentMonth
          )}
          style={{ width: 120 }}
          onChange={(value) => {
            window.postMessage(
              {
                type: POSTMESSAGE.MONTH,
                value,
              },
              "*"
            );
            setMonth((value) => value);
          }}
          options={selectMonthValue}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[20px] ">
        {data &&
          data.map((item, i) => (
            <LoggedTimeItem
              key={i}
              id={i}
              name={item.person.name}
              costRate={item.person.cost_rate}
              default_hourly_rate={item.person.default_hourly_rate}
              workableHours={item.person.workableHours}
              timeOff={item.person.noWork}
              tasks={Object.entries(item.tasks)
                .flat()
                .filter((el) => typeof el !== "string")
                .flat()}
              userImage={item.person.avatar || "/placeholder.png"}
              role={item.person.jobTitle}
              personType={item.person.peopleTypeId}
              workableDays={item.person.workableDays}
            />
          ))}
      </div>
    </section>
  );
}
