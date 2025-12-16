export interface TaskProps {
  task_id?: number; // The ID of this allocation as a task (optional, read-only)
  root_task_id?: number; // The ID of the earliest linked allocation in a chain (optional)
  parent_task_id?: number; // The ID of the direct parent of a linked allocation (optional)
  project_id: number; // The ID of the project for this allocation
  phase_id?: number; // The ID of the project phase for this allocation (optional)
  start_date: string; // Start date of this allocation
  end_date: string; // End date of this allocation
  start_time?: string; // Start time in 24-hour format (optional)
  hours: number; // Number of hours per day
  people_id?: number; // The ID of the person assigned to the allocation (omit when using people_ids field) (optional)
  people_ids?: number[]; // List of one or more people IDs assigned to the allocation (ignored if people_id is set) (optional)
  status?: number; // Status: 0 = Draft, 1 = Tentative, 2 = Confirmed, 3 = Complete (optional)
  billable?: number; // 1 = Billable, 0 = Non-billable (read-only) (optional)
  name?: string; // Name of the associated project task (optional)
  notes?: string; // Additional details about the work required (optional)
  repeat_state?: number; // Frequency of repetition: 0 = No repeat, 1 = Weekly, 2 = Monthly, etc. (optional)
  repeat_end_date?: string; // Date when the repeating allocation will cease (optional)
  created_by?: number; // Account ID of the creator (optional, read-only)
  created?: string; // Date this record was created (optional, read-only)
  modified_by?: number; // Account ID of the last modifier (optional, read-only)
  modified?: string; // Date this record was last modified (optional, read-only)
}
