import { LoggedTimeProps } from "../logged-times/LoggedTimeProps";
import { ProjectPhaseProps } from "./ProjectPhaseProps";

export interface TableReportProjectProps {
  loggedArray: loggedArrayProps[] | null;
  projectInfo: ProjectPhaseProps | null;
  totalLogged: number;
}

export interface loggedArrayProps extends LoggedTimeProps {
  name?: string;
  hourlyRate: number | string | undefined;
  phaseName?: string;
}
