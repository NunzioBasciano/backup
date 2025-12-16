export interface ReportsPeopleProps {
  name?: string; // The name of the person (optional)
  people_id?: number; // The ID of the person (optional)
  department_id?: number; // The ID of the department this person belongs to (optional)
  department?: string; // The name of the matching department (optional)
  people_type_id?: number; // 1 = Employee (default), 2 = Contractor, 3 = Placeholder (optional)
  wk_day_hrs?: Record<string, null>; // (Deprecated) Array of working hours per day, with an effective date as the field name (optional)
  capacity?: number; // Total work hours, based on availability plus non-work days if scheduled (time off & holidays reduce capacity) (optional)
  timeoff?: number; // Total time off hours scheduled within the duration (optional)
  scheduled?: number; // Total allocated hours (billable + non-billable) on the schedule within the duration (optional)
  billable?: number; // Total billable hours allocated on the schedule within the duration (optional)
  nonBillable?: number; // Total non-billable hours allocated on the schedule within the duration (optional)
  overtime?: number; // Total overtime hours allocated on the schedule within the duration (optional)
  unscheduled?: number; // Total unscheduled hours (capacity + overtime - scheduled) within the duration (optional)
  co_hours?: number[];
}
