export const formatDateWithMonthName = (date: string) => {
  const value = new Date(date);

  const formatted = value.toLocaleDateString('it-IT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return formatted;
};
