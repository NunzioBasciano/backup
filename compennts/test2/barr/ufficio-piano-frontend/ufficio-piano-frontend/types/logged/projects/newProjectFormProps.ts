import { ActionsProps } from './actions';
import { QuoteProps } from './projectProps';

export interface NewProjectFormProps {
  id?: number;
  name: string;
  cup: string;
  no_cup: number;
  date_from: string;
  date_to: string;
  amount: number;
  quotes: QuoteProps[];
  actions: ActionsProps[];
}
