import { fetchProjectTasks } from "@/action/float/project-tasks/fetchProjectTasks";
import { ProjectTaskProps } from "@/interfaces/float/project-tasks/ProjectTaskProps";
import Link from "next/link";

export default async function ProjectTasksPage() {
  const projectTasks: ProjectTaskProps[] = await fetchProjectTasks();

  return (
    <div className="m-2">
      {projectTasks &&
        projectTasks.map((projectTask) => (
          <Link
            href={`project-tasks/${projectTask.task_meta_id}`}
            key={projectTask.task_meta_id}
          >
            <div className="">
              <div className="mt-4 text-sm">
                <p>
                  <strong>Task meta id:</strong> {projectTask.task_meta_id}
                </p>
                <p>
                  <strong>Project id:</strong> {projectTask.project_id}
                </p>
                <p>
                  <strong>Phase id:</strong> {projectTask.phase_id}
                </p>
                <p>
                  <strong>Task name:</strong> {projectTask.task_name}
                </p>
                <p>
                  <strong>Billable:</strong> {projectTask.billable}
                </p>
                <p>
                  <strong>Budget:</strong> {projectTask.budget}
                </p>
                <p>
                  <strong>Count tasks:</strong> {projectTask.count_tasks}
                </p>
                <p>
                  <strong>Count logged time:</strong>{" "}
                  {projectTask.count_logged_time}
                </p>
                <p>
                  <strong>Created:</strong> {projectTask.created}
                </p>
                <p>
                  <strong>Modified:</strong> {projectTask.modified}
                </p>
              </div>
            </div>
          </Link>
        ))}
    </div>
  );
}
