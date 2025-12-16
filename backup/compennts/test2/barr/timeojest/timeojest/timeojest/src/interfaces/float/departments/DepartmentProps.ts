export interface DepartmentProps {
  readonly department_id?: number; // The unique ID of the department (optional, read-only)
  parent_id?: number | null; // The ID of the parent department (null if it's not a sub-department)
  name: string; // The name of the department (required)
}
