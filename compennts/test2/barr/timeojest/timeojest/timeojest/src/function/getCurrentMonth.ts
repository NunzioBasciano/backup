export const getCurrentMonth = () => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  return "0" + Number(currentMonth + 1).toFixed();
};
