import { SetStateAction } from 'react';
import { FormNewServiceProps } from './formNewServiceProps';

export interface ModalNewServiceProps {
  isOpen: (value: SetStateAction<boolean>) => void;
  id?: number;
}
