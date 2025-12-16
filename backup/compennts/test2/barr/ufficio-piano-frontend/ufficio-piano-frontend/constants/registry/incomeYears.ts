export const getCurrentYear = () => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  return String(currentYear);
};

const getYearsArray = (year: string) => {
  let array = [];
  for (let i = 0; i < 10; i++) {
    array.push({
      value: Number(year) - i,
      label: String(Number(year) - i),
    });
  }
  return array;
};

export const incomeyears = getYearsArray(getCurrentYear());
