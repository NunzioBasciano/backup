export interface LoggedTimeProps {
  logged_time_id?: string; // Unique ID of the logged time entry (optional, read-only)
  people_id: number; // The ID of the person for the logged time entry
  date: string; // Date of the logged time entry
  hours: number; // Total hours of the logged time entry (rounded to 2 decimal places, 0 acts as a soft-delete)
  billable?: number; // 1 = Billable, 0 = Non-billable (determined by project, phase, or task) (optional, read-only)
  notes?: string; // Additional notes about this logged time entry (optional)
  project_id: number; // The ID of the project on which this entry was logged
  phase_id?: number; // The ID of the project phase for which this entry was logged (0 indicates no phase) (optional)
  task_id?: number; // The ID of a scheduled allocation; suppresses a matching suggestion from the schedule in the UI (optional)
  task_name?: string; // The name of the project task against which this entry was logged (creates a project task name) (optional)
  locked?: number; // 1 = Locked, 0 = Unlocked (optional, read-only)
  locked_date?: string; // Date this logged time entry was last locked (optional, read-only)
  created?: string; // Date/time this record was created (optional, read-only)
  created_by?: number; // ID of the account that created this record (optional, read-only)
  modified?: string; // Date/time this record was last modified (optional, read-only)
  modified_by?: number; // ID of the account that last modified this record (optional, read-only)
  task_meta_id: number;
}
