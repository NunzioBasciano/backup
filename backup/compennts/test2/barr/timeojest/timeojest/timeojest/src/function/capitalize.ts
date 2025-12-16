export const capitalize = (value?: string) => {
  if (!value) return "";
  return `${value[0].toUpperCase()}${value.substring(1)}`;
};
