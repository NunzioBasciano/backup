import { DomainsProps } from "@/types";

export const findDomains = (id?: number, array?: DomainsProps[]) => {
  const item = array?.find((item) => item.id === id);
  if (item) return item.description;
  return undefined;
};
