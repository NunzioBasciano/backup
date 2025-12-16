import { ServicesCategoriesProps } from '@/types/logged/services-page/ServicesCategoriesProps';

export const optSelectGenerator = (array: ServicesCategoriesProps[]) => {
  const result = array.map((item, i) => {
    return {
      label: item.cat_name,
      title: item.cat_name,
      options: item.services.map((service) => {
        return {
          label: service.code + ' - ' + service.descr,
          value: service.id,
        };
      }),
    };
  });
  return result;
};
