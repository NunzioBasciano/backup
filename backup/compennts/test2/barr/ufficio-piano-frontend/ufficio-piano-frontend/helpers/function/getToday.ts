export const getToday = () => {
  const date = new Date();
  const today = date.toLocaleString('it-IT');
  const array = today.split(',');
  return array[0];
};
