export interface TeamHolidaysProps {
  readonly holiday_id?: number; // Unique identifier for the team holiday (read-only)
  name: string; // Name of the team holiday (required)
  date: string; // Date of the team holiday (format: YYYY-MM-DD)
  end_date?: string; // End date if the holiday spans multiple days (optional)
}
