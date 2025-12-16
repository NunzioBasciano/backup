export interface PhaseProps {
  phase_id?: number; // The ID of the phase (optional, read-only)
  project_id: number; // The ID of the project to which this phase belongs
  name: string; // The name of the phase
  color?: string; // The phase's color in hexadecimal (defaults to project color)
  notes?: string; // Notes related to this phase
  start_date: string; // The start date of the phase (YYYY-MM-DD)
  end_date: string; // The end date of the phase (YYYY-MM-DD)
  budget_total?: number; // The budget amount for 'hours by phase' or 'fee by phase' projects
  default_hourly_rate?: string; // The default hourly rate for fee-based budgets (accepts decimals)
  non_billable?: number; // Indicates if the phase is billable (0 = Billable, 1 = Non-billable)
  status?: number; // The status of the phase (0 = Draft, 1 = Tentative, 2 = Confirmed)
  tentative?: number; // (Deprecated - use status instead) 1 = Yes, 0 = No
  active?: number; // Indicates if the phase is active or archived (1 = Active, 0 = Archived)
  created?: string; // The date this record was created (read-only)
  modified?: string; // The date this record was last modified (read-only)
}
