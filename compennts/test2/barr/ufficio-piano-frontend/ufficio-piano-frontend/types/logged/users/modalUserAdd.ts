import { SetStateAction } from 'react';

export interface ModalUserAddProps {
  isOpen: (value: SetStateAction<boolean>) => void;
}
