import { UserProps } from '../../user';

export interface TabContentProps {
  type: '1' | '2' | '3';
  users: UserProps[] | undefined;
  title: string;
}
