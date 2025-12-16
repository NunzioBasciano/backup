export const reduceArray = (array: any[] | null, prop: string) => {
  const result = array?.reduce((acc: any[], curr) => {
    if (!acc?.some((item) => item[prop] === curr[prop])) {
      acc?.push(curr);
    }
    return acc;
  }, []);
  return result;
};

export const createOptions = (array: any, props: string) => {
  const result = array?.map((item: any) => {
    return {
      value: item[props],
      label: item[props],
    };
  });
  return result;
};
