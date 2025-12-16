import { fetchStatuses } from "@/action/float/statuses/fetchStatuses";
import { StatusProps } from "@/interfaces/float/statuses/StatusProps";
import Link from "next/link";

export default async function StatusesPage() {
  const statuses: StatusProps[] = await fetchStatuses();

  return (
    <div className="">
      {statuses &&
        statuses.map((status) => (
          <Link href={`statuses/${status.status_id}`} key={status.status_id}>
            <div className="flex flex-col m-3">
              <p>
                <strong>status id:</strong> {status.status_id}
              </p>
              <p>
                <strong>Status type id:</strong> {status.status_type_id}
              </p>
              <p>
                <strong>People id:</strong> {status.people_id}
              </p>
              <p>
                <strong>Status name:</strong> {status.status_name}
              </p>
              <p>
                <strong>Start date:</strong> {status.start_date}
              </p>
              <p>
                <strong>End date:</strong> {status.end_date}
              </p>
              <p>
                <strong>Repeat state:</strong> {status.repeat_state}
              </p>
              <p>
                <strong>Repeat end date:</strong> {status.repeat_end_date}
              </p>
              <p>
                <strong>Created:</strong> {status.created}
              </p>
              <p>
                <strong>Modified:</strong> {status.modified}
              </p>
              <p>
                <strong>Created by:</strong> {status.created_by}
              </p>
              <p>
                <strong>Modified by:</strong> {status.modified_by}
              </p>
            </div>
          </Link>
        ))}
    </div>
  );
}
