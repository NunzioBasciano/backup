import { FormRowProps } from '@/types/logged/projects/formRowProps';
import React from 'react';

function FormRow(props: FormRowProps) {
  const { children, alignItems, marginBottom } = props;
  return (
    <div
      className={` flex justify-between gap-[20px] ${marginBottom ? marginBottom : 'mb-[30px]'} ${alignItems ? alignItems : ''}`}
    >
      {children}
    </div>
  );
}

export default FormRow;
