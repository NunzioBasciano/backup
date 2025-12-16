import { ActionsProps } from '@/types/logged/projects/actions';

export const calculateDiffBetweenQuoteActions = (
  array: ActionsProps[],
  key: number,
) => {
  let counter = 0;
  array.map((item) => {
    counter =
      counter +
      (item.budgets.find((el) => el.municipality_id === key)?.budget_amount ||
        0);
    return counter;
  });
  return counter;
};
