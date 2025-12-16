import { fetchTimeOff } from "@/action/float/time-off/fetchTimeOff";
import { TimeoffProps } from "@/interfaces/float/timeOffs/TimeOffProps";

export default async function TimeOffDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const timeOff: TimeoffProps = await fetchTimeOff(paramsPage.id);

  return (
    <div className="flex flex-col m-3">
      <p>
        <strong>Timeoff id:</strong> {timeOff.timeoff_id}
      </p>
      <p>
        <strong>Timeoff type id:</strong> {timeOff.timeoff_type_id}
      </p>
      <p>
        <strong>Start date:</strong> {timeOff.start_date}
      </p>
      <p>
        <strong>End date:</strong> {timeOff.end_date}
      </p>
      <p>
        <strong>Start time:</strong> {timeOff.start_time}
      </p>
      <p>
        <strong>Hours:</strong> {timeOff.hours}
      </p>
      <p>
        <strong>Time Off notes:</strong> {timeOff.timeoff_notes}
      </p>
      <p>
        <strong>Repeat state:</strong> {timeOff.repeat_state}
      </p>
      <p>
        <strong>Status:</strong> {timeOff.status}
      </p>
      <p>
        <strong>Repeat end:</strong> {timeOff.repeat_end}
      </p>
      <p>
        <strong>Full day:</strong> {timeOff.full_day}
      </p>
      <p>
        <strong>People ids:</strong> {timeOff.people_ids}
      </p>
      <p>
        <strong>Created:</strong> {timeOff.created}
      </p>
      <p>
        <strong>Modified:</strong> {timeOff.modified}
      </p>
      <p>
        <strong>Created by:</strong> {timeOff.created_by}
      </p>
      <p>
        <strong>Modified by:</strong> {timeOff.modified_by}
      </p>
    </div>
  );
}
