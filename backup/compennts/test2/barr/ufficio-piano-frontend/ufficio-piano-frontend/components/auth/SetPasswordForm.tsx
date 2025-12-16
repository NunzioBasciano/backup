'use client';
import React, { useState } from 'react';
import { Input } from 'antd';
import { useRouter, useSearchParams } from 'next/navigation';
import { VALIDATION_ERROR } from '@/constants/auth/validationError';
import { validatePassword } from '@/helpers/function/validatePassword';
import { postResetPassword } from '@/helpers/auth/forgotPassword';
import { RESET_PASSWORD_FORM } from '@/constants/auth/auth';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import CustomButton from '../logged/CustomButton';

function SetPasswordForm() {
  const router = useRouter();

  const searchParams = useSearchParams();
  const name = searchParams.get('name');
  const rawKey = searchParams.get('key');
  const decodedKey = decodeURIComponent(decodeURIComponent(rawKey || ''));
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage('');
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    if (!name || !decodedKey) {
      setErrorMessage(VALIDATION_ERROR.FORM_SET_PASSWORD.invalid_link);
      return;
    }
    try {
      if (formData.newPassword !== formData.confirmPassword) {
        setIsLoading(false);
        setErrorMessage(VALIDATION_ERROR.FORM_RECOVERY.password_do_not_match);
      }
      if (!validatePassword(formData.newPassword)) {
        setErrorMessage(VALIDATION_ERROR.FORM_RECOVERY.password_unsafe);
      } else {
        await postResetPassword(
          decodedKey,
          formData.newPassword,
          formData.confirmPassword,
          setErrorMessage,
          router,
        );
        setIsLoading(false);
      }
    } catch (error) {
      throw error;
    }
  };
  const inputStyle =
    'min-w-[260px]!important h-[38px] mb-[10px] border border-gray200 rounded-[0px] py-[7px] px-[11px] text-[16px] font-inter font-normal leading-[24px] tracking-0';

  return (
    <form className="max-w-[260px] " action="" onSubmit={handleSubmit}>
      <Input.Password
        className={inputStyle + 'custom-password-input'}
        id={RESET_PASSWORD_FORM.NEW_PASSWORD.id}
        name={RESET_PASSWORD_FORM.NEW_PASSWORD.name}
        placeholder={RESET_PASSWORD_FORM.NEW_PASSWORD.placeholder}
        size="large"
        required={RESET_PASSWORD_FORM.NEW_PASSWORD.required}
        value={formData.newPassword}
        onChange={handleChange}
        iconRender={(visible) =>
          visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
        }
      />
      <Input.Password
        className={inputStyle + 'custom-password-input'}
        id={RESET_PASSWORD_FORM.CONFIRM_PASSWORD.id}
        name={RESET_PASSWORD_FORM.CONFIRM_PASSWORD.name}
        placeholder={RESET_PASSWORD_FORM.CONFIRM_PASSWORD.placeholder}
        size="large"
        required
        value={formData.confirmPassword}
        onChange={handleChange}
        iconRender={(visible) =>
          visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
        }
      />
      {errorMessage !== '' && (
        <span className="block font-inter font-normal text-red400 text-[12px] leading-[100%] tracking-[0] mb-[10px]">
          {errorMessage}
        </span>
      )}
      <CustomButton
        background="#271485"
        textColor="#F7F8FB"
        textButton={RESET_PASSWORD_FORM.RESET}
        htmlType="submit"
        isBlock={true}
        disabled={isLoading}
      />
    </form>
  );
}

export default SetPasswordForm;
