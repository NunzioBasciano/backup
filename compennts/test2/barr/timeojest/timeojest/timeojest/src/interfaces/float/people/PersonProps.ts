import { DepartmentProps } from "../departments/DepartmentProps";
import { PeopleTagProps } from "./PeopleTagProps";

export interface PersonProps {
  readonly people_id?: number; // Unique identifier for this person (ignored when creating a new person)
  name: string; // Full name of the person (required)
  email?: string; // Email address (optional)
  job_title?: string; // Person's job title, derived from role_id (optional)
  role_id?: number; // ID of the role associated with this person (higher order during updates)
  department?: DepartmentProps; // Associated department (optional)
  notes?: string; // Additional notes about the person (optional)
  readonly avatar_file?: string; // Filename of the person's thumbnail image (read-only)
  auto_email?: number; // Should the schedule be emailed at the start of the week? 1 = Yes, 0 = No
  employee_type?: number; // 1 = Full-time, 0 = Part-time (optional)
  work_days_hours?: number[]; // Hours available for scheduling (Sunday to Saturday) for part-time employees (optional)
  active?: number; // Is the person active? 1 = Active, 0 = Archived (archived users don't appear on schedules)
  people_type_id?: number; // Person type: 1 = Employee (default), 2 = Contractor, 3 = Placeholder
  tags?: PeopleTagProps[]; // Associated tags (optional)
  start_date?: string; // Start date of the person (optional)
  end_date?: string; // End date of the person (optional)
  default_hourly_rate?: string; // Default hourly rate for fee-based projects (accepts decimal values)
  region_id?: number; // ID of the public holiday region assigned to the person (optional)
  readonly created?: string; // Record creation date (read-only)
  readonly modified?: string; // Last modification date (read-only)
  cost_rate: string;
}
