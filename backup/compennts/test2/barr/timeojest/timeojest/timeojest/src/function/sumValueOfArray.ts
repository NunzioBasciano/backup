export const sumValueOfArray = (array: any[]) => {
  const value = array.reduce(function (x, y) {
    x = x + y.hourPerTask;
    return x;
  }, 0);

  return value;
};
