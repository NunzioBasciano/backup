import { fetchTasks } from "@/action/float/tasks/fetchTasks";
import { TaskProps } from "@/interfaces/float/tasks/TaskProps";
import Link from "next/link";

export default async function TasksPage() {
  const tasks: TaskProps[] = await fetchTasks();
  return (
    <div className="">
      {tasks &&
        tasks.map((task) => (
          <Link href={`tasks/${task.task_id}`} key={task.task_id}>
            <div className="flex flex-col m-3">
              <p>
                <strong>Task id:</strong> {task.task_id}
              </p>
              <p>
                <strong>Root task id:</strong> {task.root_task_id}
              </p>
              <p>
                <strong>Parent task id:</strong> {task.parent_task_id}
              </p>
              <p>
                <strong>Project id:</strong> {task.project_id}
              </p>
              <p>
                <strong>Phase id:</strong> {task.phase_id}
              </p>
              <p>
                <strong>Start date:</strong> {task.start_date}
              </p>
              <p>
                <strong>End date:</strong> {task.end_date}
              </p>
              <p>
                <strong>Start time:</strong> {task.start_time}
              </p>
              <p>
                <strong>Hours:</strong> {task.hours}
              </p>
              <p>
                <strong>People id:</strong> {task.people_id}
              </p>
              <p>
                <strong>People ids:</strong> {task.people_ids}
              </p>
              <p>
                <strong>Status:</strong> {task.status}
              </p>
              <p>
                <strong>Billable:</strong> {task.billable}
              </p>
              <p>
                <strong>name:</strong> {task.name}
              </p>
              <p>
                <strong>notes:</strong> {task.notes}
              </p>
              <p>
                <strong>Repeat state:</strong> {task.repeat_state}
              </p>
              <p>
                <strong>Repeat end date:</strong> {task.repeat_end_date}
              </p>
              <p>
                <strong>Created by:</strong> {task.created_by}
              </p>
              <p>
                <strong>Created:</strong> {task.created}
              </p>
              <p>
                <strong>Modified by:</strong> {task.modified_by}
              </p>
              <p>
                <strong>Modified:</strong> {task.modified}
              </p>
            </div>
          </Link>
        ))}
    </div>
  );
}
