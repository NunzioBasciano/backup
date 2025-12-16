export const getLastDayOfMonth = (value: string) => {
  switch (value) {
    case "01":
    case "03":
    case "05":
    case "07":
    case "08":
    case "10":
    case "12":
      return "31";
    case "04":
    case "06":
    case "09":
    case "11":
      return "30";
    case "02":
      return "28";
  }
};
