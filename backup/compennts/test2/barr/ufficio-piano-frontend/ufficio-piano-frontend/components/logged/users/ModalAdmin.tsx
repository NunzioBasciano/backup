'use client';
import { Input } from 'antd';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { postUser } from '@/helpers/user';
import { validateEmail } from '@/helpers/function/validateEmail';
import Label from './Label';
import CustomButton from '../CustomButton';
import { ModalUserAddProps } from '@/types/logged/users/modalUserAdd';
import { VALIDATION_ERROR } from '@/constants/auth/validationError';
import { MODAL_ADMIN } from '@/constants/users/modalAdmin';
import FormAdd from './FormAdd';

export default function ModalAdmin(props: ModalUserAddProps) {
  const { isOpen } = props;
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formLogin, setFormLogin] = useState({
    //user/add/1
    firstname: '',
    lastname: '',
    email: '',
  });
  const [errorMessage, setErrorMessage] = useState({
    firstname: '',
    lastname: '',
    email: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setIsLoading(true);
      if (validationForm()) {
        const response = await postUser(1, formLogin, setError, router);
        if (response?.data?.success) {
          setFormLogin({
            firstname: '',
            lastname: '',
            email: '',
          });
          setErrorMessage({
            firstname: '',
            lastname: '',
            email: '',
          });
          isOpen(false);
        }
      } else {
        return;
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
    router.push('/users');
  };
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage({
      firstname: '',
      lastname: '',
      email: '',
    });
    setError('');
    setFormLogin({
      ...formLogin,
      [event.target.name]: event.target.value,
    });
  };

  const validationForm = (): boolean => {
    if (formLogin.firstname.trim().length < 3) {
      setErrorMessage({
        ...errorMessage,
        firstname: VALIDATION_ERROR.MODAL_ADMIN.firstname,
      });
      return false;
    } else if (formLogin.lastname.trim().length < 3) {
      setErrorMessage({
        ...errorMessage,
        lastname: VALIDATION_ERROR.MODAL_ADMIN.lastname,
      });
      return false;
    } else if (!validateEmail(formLogin.email)) {
      setErrorMessage({
        ...errorMessage,
        email: VALIDATION_ERROR.MODAL_ADMIN.email,
      });
      return false;
    }
    return true;
  };

  return (
    <FormAdd onSubmit={handleSubmit}>
      <div className="">
        <Label text={MODAL_ADMIN.LABEL_NAME} />
        <Input
          className="rounded-[0px] py-[7px] px-[11px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          id={MODAL_ADMIN.INPUT_NAME.id}
          name={MODAL_ADMIN.INPUT_NAME.name}
          type={MODAL_ADMIN.INPUT_NAME.type}
          placeholder={MODAL_ADMIN.INPUT_NAME.placeholder}
          size="large"
          value={formLogin.firstname}
          onChange={handleChange}
          required={MODAL_ADMIN.INPUT_NAME.required}
        />
        {errorMessage.firstname !== '' && (
          <span className="text-red-500 text-sm">{errorMessage.firstname}</span>
        )}
      </div>
      <div className="">
        <Label text={MODAL_ADMIN.LABEL_LASTNAME} />
        <Input
          className="rounded-[0px] py-[7px] px-[11px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          id={MODAL_ADMIN.INPUT_LASTNAME.id}
          name={MODAL_ADMIN.INPUT_LASTNAME.name}
          type={MODAL_ADMIN.INPUT_LASTNAME.type}
          placeholder={MODAL_ADMIN.INPUT_LASTNAME.placeholder}
          size="large"
          value={formLogin.lastname}
          onChange={handleChange}
          required={MODAL_ADMIN.INPUT_LASTNAME.required}
        />
        {errorMessage.lastname !== '' && (
          <span className="text-red-500 text-sm">{errorMessage.lastname}</span>
        )}
      </div>
      <div className="">
        <Label text={MODAL_ADMIN.LABEL_EMAIL} />
        <Input
          className="rounded-[0px] py-[7px] px-[11px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          id={MODAL_ADMIN.INPUT_EMAIL.id}
          name={MODAL_ADMIN.INPUT_EMAIL.name}
          type={MODAL_ADMIN.INPUT_EMAIL.type}
          placeholder={MODAL_ADMIN.INPUT_EMAIL.placeholder}
          size="large"
          value={formLogin.email}
          onChange={handleChange}
          required={MODAL_ADMIN.INPUT_EMAIL.required}
        />
        {errorMessage.email !== '' && (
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
              firstname: '',
              lastname: '',
              email: '',
            });
            setErrorMessage({
              firstname: '',
              lastname: '',
              email: '',
            });
          }}
          textButton={MODAL_ADMIN.CANCEL_BUTTON}
        />
        <CustomButton
          background="#271485"
          textColor="#F7F8FB"
          textButton={MODAL_ADMIN.CONFIRM_BUTTON}
          htmlType={'submit'}
          loading={isLoading}
        />
      </div>
    </FormAdd>
  );
}
