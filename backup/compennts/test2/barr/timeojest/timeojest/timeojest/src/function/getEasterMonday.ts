import { getCurrentYear } from "./getCurrentYear";

function getEaster(y: any) {
  // Your computus function logic
  var date, a, b, c, m, d;
  date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setFullYear(y);
  a = y % 19;
  b = 2200 <= y && y <= 2299 ? (11 * a + 4) % 30 : (11 * a + 5) % 30;
  c = b === 0 || (b === 1 && a > 10) ? b + 1 : b;
  m = 1 <= c && c <= 19 ? 3 : 2;
  d = (50 - c) % 31;
  date.setMonth(m, d);
  date.setMonth(m, d + (7 - date.getDay()));
  return date;
}

function getEasterMonday() {
  const easter = getEaster(getCurrentYear());

  // Create a new Date object for Easter Monday
  const easterMonday = new Date(easter);

  // Add one day to the new Date object
  easterMonday.setDate(easter.getDate() + 1);

  return easterMonday.toDateString();
}

export function getMonthFromString(mon: string) {
  return new Date(Date.parse(mon + " 1, 2012")).getMonth() + 1;
}

export function getEasterNumer() {
  const pasquestta = getEasterMonday();
  const array = pasquestta.split(" ");
  let month = String(getMonthFromString(array[1]));

  if (String(month).length === 1) {
    month = `0${month}`;
  }
  const day = array[2];
  const date = `${month}-${day}`;
  return date;
}
