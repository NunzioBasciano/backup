import { ReactNode } from 'react';

export interface ContentProps {
  children: ReactNode;
  sideCard?: ReactNode;
  flexCol?: string;
  gap?: string;
}
