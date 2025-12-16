import axiosAuth from '@/lib/axiosAuth';
import { Dispatch, SetStateAction } from 'react';
import { handleError } from '../function/handleError';

export const postForgotPassword = async (
  email: string,
  setErrorMessage: Dispatch<SetStateAction<string>>,
  router: any,
) => {
  try {
    const response = await axiosAuth('auth/password/forgot', {
      method: 'POST',
      data: { email },
    });
    if (response.data.success) {
      if (response.status === 200) {
        alert(response.data.response);
        router.push('/setPassword');
      }
    } else {
      setErrorMessage(handleError(response));
    }
  } catch (error) {
    setErrorMessage(handleError(error));
  }
};

export const postResetPassword = async (
  key: string,
  password: string,
  confirm_password: string,
  setErrorMessage: Dispatch<SetStateAction<string>>,
  router: any,
) => {
  try {
    const response = await axiosAuth('/auth/password/set', {
      method: 'POST',
      data: { key, password, confirm_password },
    });
    if (response.data.success) {
      alert(response.data.response);
      router.push('/login');
    } else {
      setErrorMessage(handleError(response));
    }
  } catch (error) {
    setErrorMessage(handleError(error));
  }
};
