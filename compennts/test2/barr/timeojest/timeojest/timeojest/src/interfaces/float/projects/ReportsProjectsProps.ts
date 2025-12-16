export interface ReportsProjectsProps {
  name?: string; // The name of the project (optional)
  project_id?: number; // The project ID (optional)
  client_id?: number; // The client ID associated with the project (optional)
  scheduled?: number; // Total allocated hours scheduled for the project within the duration (optional)
  billable?: number; // Total billable allocated hours scheduled for the project within the duration (optional)
  nonBillable?: number; // Total non-billable allocated hours scheduled for the project within the duration (optional)
}
