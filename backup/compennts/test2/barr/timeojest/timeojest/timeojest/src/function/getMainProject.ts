export function mainProject(array: any[]): any | null {
  if (array.length === 0) return null;

  return array.reduce((max, item) =>
    item.hourPerTask > max.hourPerTask ? item : max
  );
}
