export const formattDateWithDay = (array: string) => {
  const elArray = array.split('-');
  const result = `${elArray[2]}/${elArray[1]}/${elArray[0]}`;
  return result;
};
