import { fetchTimeOffType } from "@/action/float/time-off-types/fetchTimeOffType";
import { TimeoffTypeProps } from "@/interfaces/float/timeOffTypes/TimeoffTypeProps";

export default async function TimeOffTypeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const timeOffType: TimeoffTypeProps = await fetchTimeOffType(paramsPage.id);

  return (
    <div className="flex flex-col m-3">
      <p>
        <strong>Time off type id:</strong> {timeOffType.timeoff_type_id}
      </p>
      <p>
        <strong>Timeoff type name:</strong> {timeOffType.timeoff_type_name}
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
  );
}
