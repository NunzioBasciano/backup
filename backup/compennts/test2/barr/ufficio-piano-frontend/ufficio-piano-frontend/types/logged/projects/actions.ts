import { DefaultProps } from '../registry/defaultProps';

export interface ActionsProps {
  id?: number;
  action_name: string;
  budgets: ActionsMunicipality[];
}

/* export interface ActionsMunicipality {
  municipality_id: number;
  budget_amount: number;
  amount?: number;
}
 */

export interface ActionsMunicipality {
  municipality_id?: number;
  municipality?: DefaultProps;
  budget_amount: number;
  amount?: number;
}
