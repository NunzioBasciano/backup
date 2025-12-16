export interface ProjectTaskProps {
  task_meta_id?: number; // The ID of the project task (optional, read-only, named for backward compatibility)
  project_id: number; // The ID of the project this task belongs to
  phase_id?: number; // The ID of the phase this task belongs to (0 if not associated with a phase)
  task_name: string; // The name of the project task (empty string is valid and used as default in UI)
  billable?: number; // Indicates if the task is billable (1 = Billable, 0 = Non-billable)
  budget?: number; // The budget amount for 'hours by task' or 'fee by task' project budgets
  count_tasks?: number; // The number of allocations (task_id) associated with this project task (read-only)
  count_logged_time?: number; // The number of logged time entries (logged_time_id) associated with this task (read-only)
  created?: string; // The date this record was created (read-only)
  modified?: string; // The date this record was last modified (read-only)
}
