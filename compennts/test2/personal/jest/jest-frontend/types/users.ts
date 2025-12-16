export interface UsersFetchProps {
  success: boolean;
  response: UsersProps[];
}
export interface UserFetchProps {
  success: boolean;
  response: UsersProps;
}

export interface UsersProps {
  id: number;
  name: string;
  email: string;
  firstname: string;
  lastname: string;
  user_type: number;
  is_active: number;
  companies: UserCompanyProps[];
}

export interface UserDataProps {
  id: number;
  name: string;
  email: string;
  firstname: string;
  lastname: string;
  user_type: number;
  is_active: number;
  user_companies: UserCompanyProps[];
  user_meta: UserMetaProps[];
}

export interface UserProps {
  success: boolean;
  response: string;
  auth_token: string;
  user_data: UserDataProps;
}

export interface UserCompanyProps {
  id?: number;
  name?: string;
  level: number;
}

export interface UserMetaFetchProps {
  success: boolean;
  response: UserMetaProps[];
}
export interface UserMetaProps {
  id: number;
  user_id: number;
  meta_key: string;
  meta_value: string;
}

export interface UserNotificationFetchProps {
  success: boolean;
  response: UserNotificationProps[];
}

export interface UserNotificationProps {
  id: number;
  user_id: number;
  company_id: number;
  service_id: number;
  invoice_id: number;
  message: string;
  is_read: number;
  is_sent: number;
  datetime: string;
}

export interface UserDeleteResponseProps {
  success: boolean;
  response: string;
}
export interface DashboardDataFetchProps {
  success: boolean;
  response: DashboardDataProps;
}
export interface DashboardDataProps {
  credits: {
    total: number;
    count: number;
  };
  net_profit: number;
  companies: number;
  users: number;
}
