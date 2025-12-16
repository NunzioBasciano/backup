import { fetchMilestons } from "@/action/float/milestons/fetchMilestons";
import { MilestoneProps } from "@/interfaces/float/milestone/MilestonesProps";
import Link from "next/link";

export default async function MilestonesPage() {
  const milestones: MilestoneProps[] = await fetchMilestons();

  return (
    <div className="m-2">
      {milestones &&
        milestones.map((milestone) => (
          <Link
            href={`milestones/${milestone.milestone_id}`}
            key={milestone.milestone_id}
          >
            <div className="mt-2 text-sm">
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
          </Link>
        ))}
    </div>
  );
}
