export interface ProjectTasksProps {
  projectId: number;
  projectName: string;
  projectTask: string;
  hourPerTask: number;
  person: {
    name: string;
    default_hourly_rate: string;
  };
}
