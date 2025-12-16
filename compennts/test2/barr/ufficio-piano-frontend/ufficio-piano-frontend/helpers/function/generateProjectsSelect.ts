import { ResponseList } from '../projects';

export const generateProjectsSelect = (array: ResponseList[]) => {
  if (array) {
    const result = array.map((item) => ({ value: item.id, label: item.name }));
    return result;
  } else {
    return [];
  }
};
