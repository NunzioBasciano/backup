import { TimeoffProps } from "../timeOffs/TimeOffProps";

export interface LoggedUserProps {
  person: {
    name: string;
    default_hourly_rate: string;
    avatar: string;
    jobTitle: string;
    noWork: TimeoffProps[];
    peopleTypeId: number;
    workDaysHours: number[] | null;
    workableHours?: number;
  };
  projects: {
    [projectId: string]: ProjectProps;
  };
}

export interface ProjectProps {
  projectId: number;
  projectName: string;
  projectTask: string;
  hourPerTask: number;
  color: string;
}
