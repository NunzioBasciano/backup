export const dateFormatter = (date: Date): string => {
  const day = date.getDate();
  const month = 1 + date.getMonth();
  const year = date.getFullYear();
  const variable = `${year}-${month}-${day}`;

  return variable;
};
