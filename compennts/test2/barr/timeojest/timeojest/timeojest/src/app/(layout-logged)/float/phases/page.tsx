import { fetchPhases } from "@/action/float/phases/fetchPhases";
import { PhaseProps } from "@/interfaces/float/phases/phaseProps";
import Link from "next/link";

export default async function PhaseSPage() {
  const phases: PhaseProps[] = await fetchPhases();

  return (
    <div className="m-2">
      {phases &&
        phases.map((phase) => (
          <Link href={`phases/${phase.phase_id}`} key={phase.phase_id}>
            <div className="">
              <div className="mt-4 text-sm">
                <p>
                  <strong>Phase id:</strong> {phase.phase_id}
                </p>
                <p>
                  <strong>Project id:</strong> {phase.project_id}
                </p>
                <p>
                  <strong>Name:</strong> {phase.name}
                </p>
                <p>
                  <strong>Color:</strong> {phase.color}
                </p>
                <p>
                  <strong>Notes:</strong> {phase.notes}
                </p>
                <p>
                  <strong>Start date:</strong> {phase.start_date}
                </p>
                <p>
                  <strong>End date:</strong> {phase.end_date}
                </p>
                <p>
                  <strong>Budget total:</strong> {phase.budget_total}
                </p>
                <p>
                  <strong>Default hourly rate:</strong>{" "}
                  {phase.default_hourly_rate}
                </p>
                <p>
                  <strong>Non billable:</strong> {phase.non_billable}
                </p>
                <p>
                  <strong>Status:</strong> {phase.status}
                </p>
                <p>
                  <strong>Tentative:</strong> {phase.tentative}
                </p>
                <p>
                  <strong>Active:</strong> {phase.active}
                </p>
                <p>
                  <strong>Created:</strong> {phase.created}
                </p>
                <p>
                  <strong>Modified:</strong> {phase.modified}
                </p>
              </div>
            </div>
          </Link>
        ))}
    </div>
  );
}
