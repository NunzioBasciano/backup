export const getMonth = (value: string) => {
  switch (value) {
    case "01":
      return "Jan";
    case "02":
      return "Feb";
    case "03":
      return "Mar";
    case "04":
      return "Apr";
    case "05":
      return "May";
    case "06":
      return "Jun";

    case "07":
      return "Jul";

    case "08":
      return "Aug";
    case "09":
      return "Sep";

    case "10":
      return "Ott";
    case "11":
      return "Nov";

    default:
      return "Dec";
  }
};

export const dateString = (date: string) => {
  const array: string[] = date.split("-");
  const month = getMonth(array.at(1) as string);
  return `${array.at(-1)} ${month} ${array.at(0)}`;
};
