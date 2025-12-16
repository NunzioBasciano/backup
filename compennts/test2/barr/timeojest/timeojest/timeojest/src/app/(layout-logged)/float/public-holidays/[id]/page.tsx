import { fetchPublicHoliday } from "@/action/float/public-holidays/fetchPublicHoliday";
import { PublicHolidayProps } from "@/interfaces/float/publicHolidays/PublicHolidayProps";

export default async function PublicHolidayDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const publicHoliday: PublicHolidayProps = await fetchPublicHoliday(
    paramsPage.id
  );

  return (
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
  );
}
