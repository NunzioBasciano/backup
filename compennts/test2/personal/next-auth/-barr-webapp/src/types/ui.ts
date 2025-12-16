import { ComponentProps } from 'react';

export interface TailwindProps {
  className?: ComponentProps<'div'>['className'];
}

export interface WithChildren {
  children?: React.ReactNode;
}

export interface WithClassName {
  className?: string;
}

export interface WithClassAndChildren {
  children?: React.ReactNode;
  className?: string;
}