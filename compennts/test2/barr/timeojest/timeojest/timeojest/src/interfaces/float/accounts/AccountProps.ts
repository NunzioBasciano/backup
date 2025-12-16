export interface AccountProps {
  account_id?: number; // The ID of this account (read-only)
  name: string; // The name of the account
  email: string; // Email address for this account
  timezone?: string; // Timezone as a TZ identifier (optional)
  avatar?: string; // URL of an image file representing the account as an avatar (optional)
  account_type?: 1 | 2 | 4 | 5 | 7; // High-level permissions of the account
  access?: number; // Granular permissions
  department_filter_id?: number; // Department ID if filtered by a department (optional)
  view_rights?: 0 | 1; // (Deprecated) Rights to view the team (1 = Yes, 0 = No)
  edit_rights?: 0 | 1; // (Deprecated) Rights to edit their schedule (1 = Yes, 0 = No)
  active?: 0 | 1; // Whether the account is active (1 = Yes, 0 = No)
  created?: string; // Date this record was created (read-only)
  modified?: string; // Date this record was last modified (read-only)
}
