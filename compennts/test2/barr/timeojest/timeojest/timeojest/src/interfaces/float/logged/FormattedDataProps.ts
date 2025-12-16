export interface FormattedDataProps {
  person: {
    name: string;
    default_hourly_rate: string;
    noWork: number;
    avatar: string;
    jobTitle: string;
    peopleTypeId: number;
    workableHours: number;
    workDaysHours: number[];
    workableDays: number;
    cost_rate: string;
  };
  tasks: {
    [projectId: string]: ProjectProps[];
  };
}

export interface ProjectProps {
  projectId: number;
  projectName: string;
  projectTask: string;
  hourPerTask: number;
  color: string;
}
