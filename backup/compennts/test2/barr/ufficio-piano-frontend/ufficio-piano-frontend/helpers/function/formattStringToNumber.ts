export const formattStringToNumber = (value: string) => {
  if (value.length > 0) {
    const result = Number(value.replace(',', '.'));
    return result;
  } else {
    return 0;
  }
};
