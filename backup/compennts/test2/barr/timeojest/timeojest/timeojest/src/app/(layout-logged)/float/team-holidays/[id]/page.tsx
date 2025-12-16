import { fetchTeamHoliday } from "@/action/float/team-holidays/fetchTeamHoliday";
import { TeamHolidaysProps } from "@/interfaces/float/teamHolidays/TeamHolidaysProps";

export default async function TeamHolidayDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const teamHoliday: TeamHolidaysProps = await fetchTeamHoliday(paramsPage.id);

  return (
    <div className="flex flex-col m-3">
      <p>
        <strong>Holiday id:</strong> {teamHoliday.holiday_id}
      </p>
      <p>
        <strong>Name:</strong> {teamHoliday.name}
      </p>
      <p>
        <strong>Date:</strong> {teamHoliday.date}
      </p>
      <p>
        <strong>End date:</strong> {teamHoliday.end_date}
      </p>
    </div>
  );
}
