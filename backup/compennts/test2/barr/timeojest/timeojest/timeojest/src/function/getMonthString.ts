export const getMonthString = (month: string) => {
  switch (month) {
    case "01":
      return "Gennaio";
    case "02":
      return "Febbraio";
    case "03":
      return "Marzo";
    case "04":
      return "Aprile";
    case "05":
      return "Maggio";
    case "06":
      return "Giugno";
    case "07":
      return "Luglio";
    case "08":
      return "Agosto";
    case "09":
      return "Settembre";
    case "10":
      return "Ottobre";
    case "11":
      return "Novembre";
    default:
      return "Dicembre";
  }
};
