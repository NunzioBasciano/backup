import { ProjectReduce } from "./ProjectReduce";

export interface reduceProjectsProps {
  draft: ProjectReduce[];
  tentative: ProjectReduce[];
  confirmed: ProjectReduce[];
}
