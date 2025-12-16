export interface StatusProps {
  readonly status_id?: number; // Unique identifier for the status (read-only)
  status_type_id: number; // Status type ID (1 = Home, 2 = Travel, 3 = Custom, 4 = Office)
  people_id: number; // ID of the person assigned to this status
  status_name?: string; // Name for a custom status (only if status_type_id = 3), null for other types
  start_date: string; // Start date of this status
  end_date: string; // End date of this status
  repeat_state?: number; // Frequency of repetition (0 = No repeat, 1 = Weekly, 2 = Monthly, etc.)
  repeat_end_date?: string; // End date for the repeating status (optional)
  readonly created?: string; // Date when the status was created (read-only)
  readonly modified?: string; // Date when the status was last modified (read-only)
  readonly created_by?: number; // Account ID of the person who created this status (read-only)
  readonly modified_by?: number; // Account ID of the person who last modified this status (read-only)
}
