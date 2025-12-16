import { fetchTimeOffTypes } from "@/action/float/time-off-types/fetchTimeOffTypes";
import { TimeoffTypeProps } from "@/interfaces/float/timeOffTypes/TimeoffTypeProps";
import Link from "next/link";

export default async function TimeOffTypesPage() {
  const timeOffTypes: TimeoffTypeProps[] = await fetchTimeOffTypes();

  return (
    <div className="">
      {timeOffTypes &&
        timeOffTypes.map((timeOffType) => (
          <Link
            href={`time-off-types/${timeOffType.timeoff_type_id}`}
            key={timeOffType.timeoff_type_id}
          >
            <div className="flex flex-col m-3">
              <p>
                <strong>Time off type id:</strong> {timeOffType.timeoff_type_id}
              </p>
              <p>
                <strong>Timeoff type name:</strong>{" "}
                {timeOffType.timeoff_type_name}
              </p>
              <p>
                <strong>Color:</strong> {timeOffType.color}
              </p>
              <p>
                <strong>Active:</strong> {timeOffType.active}
              </p>
              <p>
                <strong>Created by:</strong> {timeOffType.created_by}
              </p>
            </div>
          </Link>
        ))}
    </div>
  );
}
