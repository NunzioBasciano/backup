import { fetchMileston } from "@/action/float/milestons/fetchMileston";
import { MilestoneProps } from "@/interfaces/float/milestone/MilestonesProps";

export default async function MilestoneDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const paramsPage = await params;

  const milestone: MilestoneProps = await fetchMileston(paramsPage.id);

  return (
    <div className="m-2 text-sm">
      <p>
        <strong>Milestone id:</strong> {milestone.milestone_id}
      </p>
      <p>
        <strong>Name:</strong> {milestone.name}
      </p>
      <p>
        <strong>Project id:</strong> {milestone.project_id}
      </p>
      <p>
        <strong>Phase id:</strong> {milestone.phase_id}
      </p>
      <p>
        <strong>Date:</strong> {milestone.date}
      </p>
      <p>
        <strong>End date:</strong> {milestone.end_date}
      </p>
      <p>
        <strong>Created:</strong> {milestone.created}
      </p>
      <p>
        <strong>Modified:</strong> {milestone.modified}
      </p>
    </div>
  );
}
