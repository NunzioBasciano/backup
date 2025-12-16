import { ReactNode } from 'react';

export interface FormAddProps {
  children: ReactNode;
  onSubmit: (event: React.FormEvent) => void;
}
