import { ProjectResponseProps } from './projectProps';

export interface ProjectActionProps {
  project: Project;
  action: Action;
  customers: ProjectResponseProps;
}

interface Project {
  id: number;
  name: string;
}

interface Action {
  id: number;
  name: string;
  budgets: Budget[];
}

interface Budget {
  amount: number;
  municipality: Municipality;
}

interface Municipality {
  id: number;
  descr: string;
}
