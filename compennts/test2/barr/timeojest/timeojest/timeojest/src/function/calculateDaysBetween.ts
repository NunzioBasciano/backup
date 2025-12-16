export function calculateDaysBetween(
  startDate: string,
  endDate: string
): number {
  if (!startDate || !endDate) return 0;

  // counter
  let workDays = 0;

  const start = new Date(startDate);
  let end = new Date(endDate);
  const today = new Date();

  // if end is in the future set today
  if (end > today) {
    end = today;
  }
  // if start is in the future
  if (start > today) {
    workDays += 0;
  }

  const currentDate = new Date(start); // Iniziamo dal giorno di inizio

  while (currentDate <= end) {
    const dayOfWeek = currentDate.getDay(); // 0 = Domenica, 6 = Sabato
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      workDays++;
    }
    currentDate.setDate(currentDate.getDate() + 1); // Passa al giorno successivo
  }

  return workDays;
}
