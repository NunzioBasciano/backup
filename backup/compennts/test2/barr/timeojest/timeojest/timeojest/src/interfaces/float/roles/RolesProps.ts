export interface RoleProps {
  readonly id?: number; // Unique identifier for the role (read-only)
  name: string; // Name of the role (required)
  default_hourly_rate?: string; // Default hourly rate for fee-based projects (optional)
  readonly created?: string; // Date/time when the record was created (read-only)
  readonly created_by?: number; // ID of the account that created this record (read-only)
  readonly modified?: string; // Date/time when the record was last modified (read-only)
  readonly modified_by?: number; // ID of the account that last modified this record (read-only)
}
