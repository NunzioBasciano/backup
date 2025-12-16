export interface PublicHolidayProps {
  readonly id?: number; // Unique identifier for the holiday per region (read-only)
  name?: string; // Name of the holiday (optional)
  region?: number; // ID of the region this holiday belongs to (optional)
  dates?: string[]; // Array of dates for the holiday (format: YYYY-MM-DD) (optional)
}
