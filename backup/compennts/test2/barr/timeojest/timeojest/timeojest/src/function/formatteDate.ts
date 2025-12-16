export const formattedDate = (array: string[]) => {
  const date = array.map((el) => {
    const elArray = el.split("-");
    const result = `${elArray[1]}/${elArray[2]}/${elArray[0]}`;
    return result;
  });

  return date;
};
