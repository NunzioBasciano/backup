export interface MilestoneProps {
  milestone_id?: number; // The ID of this milestone (optional, read-only)
  name: string; // The name of the milestone
  project_id: number; // The project that this milestone belongs to
  phase_id?: number; // The phase that this milestone belongs to (optional)
  date: string; // The start date of the milestone
  end_date?: string; // The end date of the milestone if it lasts more than one day (optional)
  created?: string; // The date this record was created (read-only)
  modified?: string; // The date this record was last modified (read-only)
}
