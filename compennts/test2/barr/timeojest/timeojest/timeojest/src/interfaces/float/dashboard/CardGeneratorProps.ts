import { PersonProps } from "../people/PersonProps";

export interface CardGeneratorProps {
  title: string;
  type: string;
  peopleArray?: PersonProps[];
}
