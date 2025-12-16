import {
  ActionsMunicipality,
  ActionsProps,
} from '@/types/logged/projects/actions';

export function reduceActions(array: ActionsProps[]) {
  const copyQuotes = array.map((item) => {
    return {
      action_name: item.action_name,
      budgets: item.budgets.map((item: ActionsMunicipality) => {
        return {
          municipality_id: item?.municipality?.id,
          budget_amount: item.amount,
        };
      }),
    };
  });
  return copyQuotes;
}
