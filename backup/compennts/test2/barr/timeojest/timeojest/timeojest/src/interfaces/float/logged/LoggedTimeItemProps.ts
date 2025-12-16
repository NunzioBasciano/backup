import { ProjectProps } from "./LoggedUserProps";

export interface LoggedTimeItemProps {
  id: number;
  name?: string;
  default_hourly_rate?: string;
  timeOff: number;
  tasks?: ProjectProps[];
  workableHours: number;
  userImage: string;
  role: string;
  personType: number;
  workableDays: number;
  costRate: string;
}
