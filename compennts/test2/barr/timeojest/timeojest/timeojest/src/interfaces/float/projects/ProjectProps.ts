export interface ProjectProps {
  readonly project_id?: number; // Unique identifier for the project (read-only)
  name: string; // Name of the project (required)
  project_code?: string; // Optional third-party identifier (unique, case-insensitive)
  client_id?: number; // ID of the project's client (optional)
  color?: string; // Project color in hexadecimal (optional)
  notes?: string; // Notes related to the project (optional)
  tags?: string[]; // List of tags associated with the project (optional)
  budget_type?: number; // Budget type: 1 = Total hours, 2 = Total fee, 3 = Hourly fee (optional)
  budget_total?: number | null; // Budget amount for Total hours or Total fee (null for Hourly fee)
  budget_per_phase?: number; // (Deprecated) Is budget set per phase? 1 = Yes, 0 = No (optional)
  budget_priority?: number; // Budget level: 0 = Project, 1 = Phase, 2 = Task (optional)
  default_hourly_rate?: string; // Default hourly rate for fee-based budgets (optional, supports decimal)
  non_billable?: number; // Is the project billable? 0 = Billable, 1 = Non-billable (optional)
  status?: number; // Project status: 0 = Draft, 1 = Tentative, 2 = Confirmed (optional)
  tentative?: number; // (Deprecated) Is project tentative? 1 = Yes, 0 = No (optional)
  locked_task_list?: number; // Are project tasks locked to non-managers? 1 = Yes, 0 = No (optional)
  active?: number; // Is the project active? 1 = Active, 0 = Archived (optional)
  project_manager?: number; // Account ID of the assigned project manager (optional)
  all_pms_schedule?: number; // Do all project managers have scheduling rights? 1 = Yes, 0 = No (optional)
  readonly created?: string; // Creation date (read-only)
  readonly modified?: string; // Last modified date (read-only)
  readonly start_date?: string; // Calculated start date (earliest phase, milestone, task, or log)
  readonly end_date?: string; // Calculated end date (latest phase, milestone, task, or log)
  project_team: ProjectTeamProps[];
}

interface ProjectTeamProps {
  hourly_rate: string;
  people_id: number;
  phase_id: number;
}
