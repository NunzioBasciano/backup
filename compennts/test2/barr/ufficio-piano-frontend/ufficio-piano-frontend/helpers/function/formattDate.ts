import { getMonthString } from './getMonthString';

export const formattDate = (date: string) => {
  const dateArray = date.split('-');
  return `${getMonthString(dateArray[1])} ${dateArray[0]}`;
};
