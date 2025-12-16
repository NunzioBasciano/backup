import { FormAddProps } from '@/types/logged/users/formAdd';
import React from 'react';
function FormAdd(props: FormAddProps) {
  const { children, onSubmit } = props;
  return (
    <form className="flex flex-col gap-[10px]" action="" onSubmit={onSubmit}>
      {children}
    </form>
  );
}

export default FormAdd;
