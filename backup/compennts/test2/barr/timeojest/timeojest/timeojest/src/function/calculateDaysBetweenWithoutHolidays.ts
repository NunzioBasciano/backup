export function calculateDaysBetweenWithoutHoliday(
  startDate: string,
  endDate: string,
  holidays?: object,
  arrayHours?: number[]
) {
  if (!startDate || !endDate) return 0;

  let workDays = 0;
  const start = new Date(startDate);
  const end = new Date(endDate);

  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  let holidaySet: Set<string> | undefined;
  if (holidays) {
    const keys = Object.keys(holidays);
    const normalized = keys.map((k) => {
      const parts = k.split("-");
      if (parts.length >= 2) {
        const mm = parts[0].padStart(2, "0");
        const dd = parts[1].padStart(2, "0");
        return `${mm}-${dd}`;
      }
      return k;
    });
    holidaySet = new Set(normalized);
  }

  const currentDate = new Date(start);
  const resultArray: { day: string; hours: number }[] = [];

  while (currentDate <= end) {
    const dayOfWeek = currentDate.getDay(); // 0 = Domenica, 6 = Sabato
    const mm = String(currentDate.getMonth() + 1).padStart(2, "0");
    const dd = String(currentDate.getDate()).padStart(2, "0");
    const formattedDate = `${mm}-${dd}`;

    let hours = 0;

    if (dayOfWeek !== 0 && dayOfWeek !== 6 && !holidaySet?.has(formattedDate)) {
      workDays++;
      if (arrayHours) {
        hours = arrayHours[dayOfWeek] ?? 0; // prende ore dal parametro opzionale
      }
    }

    if (arrayHours) {
      resultArray.push({ day: dd, hours });
    }

    currentDate.setDate(currentDate.getDate() + 1);
  }

  const totalHours = resultArray.reduce((acc, el) => acc + el.hours, 0);

  return !arrayHours ? workDays : totalHours;
}
