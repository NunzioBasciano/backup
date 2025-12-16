export const toEuroString = (value: number | string, format?: string) => {
  /*   console.log(typeof value);
    console.log(value); */

  if (typeof value === "string") {
    value = parseFloat(value);
  }
  const formatter = new Intl.NumberFormat(format ?? "it-IT", {
    style: "currency",
    currency: "EUR",
  });
  const euroValue = parseFloat(value.toFixed(2));
  return formatter.format(euroValue);
};
