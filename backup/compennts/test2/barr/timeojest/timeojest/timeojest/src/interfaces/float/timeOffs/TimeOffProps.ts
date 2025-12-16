export interface TimeoffProps {
  readonly timeoff_id?: number; // Unique identifier for the time off (read-only)
  timeoff_type_id: number; // ID of the time off type (required)
  start_date: string; // Start date of the time off
  end_date: string; // End date of the time off
  start_time?: string; // Start time of the time off in 24-hour format (optional)
  hours: number; // Number of hours per day for this time off (not required for full-day leave)
  timeoff_notes?: string; // Additional notes about the time off (optional)
  repeat_state?: number; // Frequency of repetition (0 = No repeat, 1 = Weekly, 2 = Monthly, etc.)
  status?: number; // Status of the time off (1 = Tentative, 2 = Confirmed)
  repeat_end?: string; // End date for the repeating time off (optional)
  full_day?: number; // Is this a full-day time off? (1 = Yes, 0 = No)
  people_ids: number[]; // List of people IDs assigned to this time off
  readonly created?: string; // Date when the record was created (read-only)
  readonly modified?: string; // Date when the record was last modified (read-only)
  readonly created_by?: number; // Account ID of the person who created this record (read-only)
  readonly modified_by?: number; // Account ID of the person who last modified this record (read-only)
}
