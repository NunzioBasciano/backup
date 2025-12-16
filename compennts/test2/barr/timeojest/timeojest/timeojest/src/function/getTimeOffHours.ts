import { TimeoffProps } from "@/interfaces/float/timeOffs/TimeOffProps";
import { calculateDaysBetween } from "./calculateDaysBetween";

export const getTimeOffHours = (array: TimeoffProps[]) => {
  let counter = 0;
  if (array.length > 0 && array !== undefined && Array.isArray(array)) {
    array.map((item) => {
      if (item.hours !== null) {
        counter = counter + item.hours;
      }
      if (item.full_day !== 0) {
        const days = calculateDaysBetween(item.start_date, item.end_date);
        counter = counter + days * 8;
      }
    });
    return counter;
  } else return 0;
};
