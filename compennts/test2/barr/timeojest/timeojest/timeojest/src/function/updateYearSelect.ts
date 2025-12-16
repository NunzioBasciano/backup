export const updateYearSelect = (array: any[], currentYear: number) => {
  let biggest = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i].value > biggest) {
      biggest = array[i].value;
    }
  }
  if (currentYear > biggest) {
    array.push({ value: currentYear, label: String(currentYear) });
  }
  return array;
};
