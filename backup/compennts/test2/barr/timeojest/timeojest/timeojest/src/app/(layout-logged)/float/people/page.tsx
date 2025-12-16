import { fetchPeopleReports } from "@/action/float/reports/fetchPeopleReports";
import { ReportsListPeopleProps } from "@/interfaces/float/reports/people/ReportsListPeopleProps";

export default async function PeopleReportsPage() {
  const peopleReports: ReportsListPeopleProps = await fetchPeopleReports();
  return (
    <div className="">
      {peopleReports &&
        peopleReports?.people?.map((person) => (
          <div key={person.people_id}>
            <div className="flex flex-col m-3 p-3 border rounded shadow-md">
              <p>
                <strong>Nome:</strong> {person.name}
              </p>
              <p>
                <strong>People id:</strong> {person.people_id}
              </p>
              <p>
                <strong>Department id:</strong> {person.department_id}
              </p>
              <p>
                <strong>Department:</strong> {person.department}
              </p>
              <p>
                <strong>People type id:</strong> {person.people_type_id}
              </p>
              <div className="border">
                {/* Is possible to pass date start and date and for define interval */}
                {person.wk_day_hrs &&
                  Object.entries(person.wk_day_hrs).map(([date, hours]) => {
                    const hoursArray = hours as number[] | null; // Cast per evitare `never`

                    return (
                      <div key={date}>
                        <p>
                          <strong>Data:</strong> {date}
                        </p>
                        <p>
                          <strong>Week day hrs:</strong>{" "}
                          {Array.isArray(hoursArray)
                            ? hoursArray.join(", ")
                            : "Nessun dato"}
                        </p>
                      </div>
                    );
                  })}
              </div>
              <p>
                <strong>Capacity:</strong> {person.capacity}
              </p>
              <p>
                <strong>Timeoff:</strong> {person.timeoff}
              </p>
              <p>
                <strong>Scheduled:</strong> {person.scheduled}
              </p>
              <p>
                <strong>Billable:</strong> {person.billable}
              </p>
              <p>
                <strong>NonBillable:</strong> {person.nonBillable}
              </p>
              <p>
                <strong>Overtime:</strong> {person.overtime}
              </p>
              <p>
                <strong>Unscheduled:</strong> {person.unscheduled}
              </p>
            </div>
          </div>
        ))}
    </div>
  );
}
