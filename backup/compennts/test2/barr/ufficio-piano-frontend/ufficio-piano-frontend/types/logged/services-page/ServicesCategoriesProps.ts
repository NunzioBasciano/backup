export interface ServicesCategoriesProps {
  cat_id: number;
  cat_name: string;
  /*   services_cat_id: number; */
  services: ServicesProps[];
}

interface ServicesProps {
  id: number;
  code: string;
  descr: string;
  status: number;
}
