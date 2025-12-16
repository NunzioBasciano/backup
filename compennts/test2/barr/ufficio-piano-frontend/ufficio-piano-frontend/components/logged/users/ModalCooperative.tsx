'use client';

import { Input } from 'antd';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ModalUserAddProps } from '@/types/logged/users/modalUserAdd';
import Label from './Label';
import { MODAL_COOPERATIVE } from '@/constants/users/modalCooperative';
import CustomButton from '../CustomButton';
import { VALIDATION_ERROR } from '@/constants/auth/validationError';
import { validateEmail } from '@/helpers/function/validateEmail';
import { postUser } from '@/helpers/user';
import FormAdd from './FormAdd';

export default function ModalCooperative(props: ModalUserAddProps) {
  const { isOpen } = props;
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formLogin, setFormLogin] = useState({
    company_name: '',
    email: '',
  });
  const [errorMessage, setErrorMessage] = useState({
    company_name: '',
    email: '',
  });
  const [error, setError] = useState('');
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setIsLoading(true);
      if (validationForm()) {
        const response = await postUser(3, formLogin, setError, router);
        if (response?.data?.success) {
          setFormLogin({
            company_name: '',
            email: '',
          });
          setErrorMessage({
            company_name: '',
            email: '',
          });
          isOpen(false);
        }
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
      isOpen;
    }
    router.push('/users');
  };
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormLogin({
      ...formLogin,
      [event.target.name]: event.target.value,
    });
  };

  const validationForm = (): boolean => {
    if (formLogin.company_name.trim().length < 2) {
      setErrorMessage({
        ...errorMessage,
        company_name: VALIDATION_ERROR.MODAL_COOPERATIVE.company_name,
      });
      return false;
    } else if (!validateEmail(formLogin.email)) {
      setErrorMessage({
        ...errorMessage,
        email: VALIDATION_ERROR.MODAL_COOPERATIVE.email,
      });
      return false;
    }
    return true;
  };
  return (
    <FormAdd onSubmit={handleSubmit}>
      <div className="">
        <Label text={MODAL_COOPERATIVE.LABEL_COMPANY_NAME} />
        <Input
          className="rounded-[0px] py-[7px] px-[11px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          id={MODAL_COOPERATIVE.INPUT_COMPANY_NAME.id}
          name={MODAL_COOPERATIVE.INPUT_COMPANY_NAME.name}
          type={MODAL_COOPERATIVE.INPUT_COMPANY_NAME.type}
          placeholder={MODAL_COOPERATIVE.INPUT_COMPANY_NAME.placeholder}
          size="large"
          value={formLogin.company_name}
          onChange={handleChange}
          required={MODAL_COOPERATIVE.INPUT_COMPANY_NAME.required}
        />
        {errorMessage.company_name !== '' && (
          <span className="text-red-500 text-sm">
            {errorMessage.company_name}
          </span>
        )}
      </div>
      <div className="">
        <Label text={MODAL_COOPERATIVE.LABEL_EMAIL} />
        <Input
          className="rounded-[0px] py-[7px] px-[11px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          id={MODAL_COOPERATIVE.INPUT_EMAIL.id}
          name={MODAL_COOPERATIVE.INPUT_EMAIL.name}
          type={MODAL_COOPERATIVE.INPUT_EMAIL.type}
          placeholder={MODAL_COOPERATIVE.INPUT_EMAIL.placeholder}
          size="large"
          value={formLogin.email}
          onChange={handleChange}
          required={MODAL_COOPERATIVE.INPUT_EMAIL.required}
        />
        {errorMessage.company_name !== '' && (
          <span className="text-red-500 text-sm">{errorMessage.email}</span>
        )}
      </div>
      {error !== '' && <span className="text-red-500 text-sm">{error}</span>}

      <div className="flex mt-[20px] justify-between">
        <CustomButton
          background="white"
          textColor="#271485"
          border="#271485"
          onCLick={() => {
            isOpen(false);
            setFormLogin({
              company_name: '',
              email: '',
            });
            setErrorMessage({
              company_name: '',
              email: '',
            });
          }}
          textButton={MODAL_COOPERATIVE.CANCEL_BUTTON}
        />
        <CustomButton
          background="#271485"
          textColor="#F7F8FB"
          textButton={MODAL_COOPERATIVE.CONFIRM_BUTTON}
          htmlType={'submit'}
          loading={isLoading}
        />
      </div>
    </FormAdd>
  );
}
