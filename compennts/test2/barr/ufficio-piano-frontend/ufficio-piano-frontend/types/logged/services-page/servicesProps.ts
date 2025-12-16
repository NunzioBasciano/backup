import { DefaultProps } from '../registry/defaultProps';

export interface ServicesProps {
  id: number;
  hour_cost: number;
  hours: number;
  professional: DefaultProps;
  service: {
    id: number;
    code: string;
    descr: string;
    status: number;
    category: DefaultProps;
  };
  total_cost: number;
}
