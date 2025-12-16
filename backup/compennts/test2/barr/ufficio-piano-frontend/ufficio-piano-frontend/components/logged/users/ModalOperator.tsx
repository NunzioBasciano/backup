'use client';
import { Input, Select } from 'antd';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Label from './Label';
import { MODAL_OPERATOR } from '@/constants/users/modalOperator';
import { VALIDATION_ERROR } from '@/constants/auth/validationError';
import { validateEmail } from '@/helpers/function/validateEmail';
import CustomButton from '../CustomButton';
import { ModalUserAddProps } from '@/types/logged/users/modalUserAdd';
import { postUser } from '@/helpers/user';
import FormAdd from './FormAdd';

export default function ModalOperator(props: ModalUserAddProps) {
  const { isOpen } = props;
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formLogin, setFormLogin] = useState({
    municipality_id: '',
    firstname: '',
    lastname: '',
    email: '',
  });

  const [errorMessage, setErrorMessage] = useState({
    municipality_id: '',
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
        const response = await postUser(2, formLogin, setError, router);
        if (response?.data?.success) {
          setFormLogin({
            municipality_id: '',
            firstname: '',
            lastname: '',
            email: '',
          });
          setErrorMessage({
            municipality_id: '',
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
  const handleSelectChange = (value: string) => {
    setFormLogin({ ...formLogin, municipality_id: value });
  };
  const validationForm = (): boolean => {
    if (formLogin.municipality_id === '') {
      setErrorMessage({
        ...errorMessage,
        municipality_id: VALIDATION_ERROR.MODAL_OPERATOR.municipality_id,
      });
    } else if (formLogin.firstname.trim().length < 3) {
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
        <Label text={MODAL_OPERATOR.LABEL_MUNICIPALITY} />
        <Select
          id="select"
          dropdownStyle={{ borderRadius: '0px' }}
          className="h-[38px] font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          placeholder="Seleziona Comune di provenienza"
          style={{ width: '100%' }}
          onChange={handleSelectChange}
          aria-required
          options={[
            {
              value: '1',
              label: 'Lentini',
            },
            {
              value: '2',
              label: 'Carlentini',
            },
            {
              value: '3',
              label: 'Francofonte',
            },
          ]}
        />
        {errorMessage.firstname !== '' && (
          <span className="text-red-500 text-sm">
            {errorMessage.municipality_id}
          </span>
        )}
      </div>
      <div className="">
        <Label text={MODAL_OPERATOR.LABEL_NAME} />
        <Input
          className="rounded-[0px] py-[7px] px-[11px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          id={MODAL_OPERATOR.INPUT_NAME.id}
          name={MODAL_OPERATOR.INPUT_NAME.name}
          type={MODAL_OPERATOR.INPUT_NAME.type}
          placeholder={MODAL_OPERATOR.INPUT_NAME.placeholder}
          size="large"
          value={formLogin.firstname}
          onChange={handleChange}
          required={MODAL_OPERATOR.INPUT_NAME.required}
        />
        {errorMessage.firstname !== '' && (
          <span className="text-red-500 text-sm">{errorMessage.firstname}</span>
        )}
      </div>
      <div className="">
        <Label text={MODAL_OPERATOR.LABEL_LASTNAME} />
        <Input
          className="rounded-[0px] py-[7px] px-[11px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          id={MODAL_OPERATOR.INPUT_LASTNAME.id}
          name={MODAL_OPERATOR.INPUT_LASTNAME.name}
          type={MODAL_OPERATOR.INPUT_LASTNAME.type}
          placeholder={MODAL_OPERATOR.INPUT_LASTNAME.placeholder}
          size="large"
          value={formLogin.lastname}
          onChange={handleChange}
          required={MODAL_OPERATOR.INPUT_LASTNAME.required}
        />
        {errorMessage.lastname !== '' && (
          <span className="text-red-500 text-sm">{errorMessage.lastname}</span>
        )}
      </div>
      <div className="">
        <Label text={MODAL_OPERATOR.LABEL_EMAIL} />
        <Input
          className="rounded-[0px] py-[7px] px-[11px] border-[1px] border-gray_10 font-inter font-normal text-[16px] leading-[24px] tracking-[0px]"
          id={MODAL_OPERATOR.INPUT_EMAIL.id}
          name={MODAL_OPERATOR.INPUT_EMAIL.name}
          type={MODAL_OPERATOR.INPUT_EMAIL.type}
          placeholder={MODAL_OPERATOR.INPUT_EMAIL.placeholder}
          size="large"
          value={formLogin.email}
          onChange={handleChange}
          required={MODAL_OPERATOR.INPUT_EMAIL.required}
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
              municipality_id: '',
              firstname: '',
              lastname: '',
              email: '',
            });
            setErrorMessage({
              municipality_id: '',
              firstname: '',
              lastname: '',
              email: '',
            });
          }}
          textButton={MODAL_OPERATOR.CANCEL_BUTTON}
        />
        <CustomButton
          background="#271485"
          textColor="#F7F8FB"
          textButton={MODAL_OPERATOR.CONFIRM_BUTTON}
          htmlType={'submit'}
          loading={isLoading}
        />
      </div>
    </FormAdd>
  );
}
