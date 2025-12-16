import { fetchPublicHolidays } from "@/action/float/public-holidays/fetchPublicHolidays";
import { PublicHolidayProps } from "@/interfaces/float/publicHolidays/PublicHolidayProps";
import Link from "next/link";

export default async function PublicHolidaysPage() {
  const publicHolidays: PublicHolidayProps[] = await fetchPublicHolidays();

  return (
    <div className="">
      {publicHolidays &&
        publicHolidays.map((publicHoliday) => (
          <Link
            href={`public-holidays/${publicHoliday.id}`}
            key={publicHoliday.id}
          >
            <div className="flex flex-col m-3">
              <p>
                <strong>Id:</strong> {publicHoliday.id}
              </p>
              <p>
                <strong>Name:</strong> {publicHoliday.name}
              </p>
              <p>
                <strong>Region:</strong> {publicHoliday.region}
              </p>
              <p>
                <strong>Dates:</strong> {publicHoliday.dates}
              </p>
            </div>
          </Link>
        ))}
    </div>
  );
}
