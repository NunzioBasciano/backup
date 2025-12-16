import { ReactNode } from 'react';

export interface CustomButtonTextProps {
  onCLick?: () => void;
  textButton?: string;
  children?: ReactNode;
  childrenRight?: boolean;
}
