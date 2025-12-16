import { getMonth } from "./dateString";

export const formattCreateLastEditDate = (value: string) => {
  const dateArray = value.split("-");
  const dayHourArray = dateArray.at(-1)?.split("T");
  const array4 = dayHourArray?.at(-1)?.split(".");
  const result = `${dayHourArray?.at(0)} ${getMonth(
    String(dateArray?.at(1))
  )} ${dateArray.at(0)} - ${array4?.at(0)}`;
  return result;
};
