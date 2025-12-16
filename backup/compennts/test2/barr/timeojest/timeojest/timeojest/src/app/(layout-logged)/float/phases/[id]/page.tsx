import { fetchPhase } from "@/action/float/phases/fetchPhase";
import { PhaseProps } from "@/interfaces/float/phases/phaseProps";

export default async function PhaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const phase: PhaseProps = await fetchPhase(paramsPage.id);

  return (
    <div className="m-2 text-sm">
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
        <strong>Default hourly rate:</strong> {phase.default_hourly_rate}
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
  );
}
