export interface TimeoffTypeProps {
  readonly timeoff_type_id?: number; // Unique identifier for the time off type (read-only)
  timeoff_type_name: string; // Name of the time off type (the name "*" is reserved)
  color?: string; // Hexadecimal color code for the time off type (optional)
  active?: number; // Indicates if the time off type is active (1 = Active, 0 = Archived)
  readonly created_by?: number; // Account ID of the person who created this record (read-only)
}
