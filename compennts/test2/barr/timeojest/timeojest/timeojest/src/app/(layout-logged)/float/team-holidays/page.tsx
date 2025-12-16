import { fetchTeamHolidays } from "@/action/float/team-holidays/fetchTeamHolidays";
import { TeamHolidaysProps } from "@/interfaces/float/teamHolidays/TeamHolidaysProps";
import Link from "next/link";

export default async function TeamHolidaysPage() {
  const teamHolidays: TeamHolidaysProps[] = await fetchTeamHolidays();
  return (
    <div className="">
      {teamHolidays &&
        teamHolidays.map((teamHoliday) => (
          <Link
            href={`team-holidays/${teamHoliday.holiday_id}`}
            key={teamHoliday.holiday_id}
          >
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
          </Link>
        ))}
    </div>
  );
}
