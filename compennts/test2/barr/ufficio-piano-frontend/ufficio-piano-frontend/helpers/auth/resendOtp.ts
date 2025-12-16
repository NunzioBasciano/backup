import { Dispatch, SetStateAction } from 'react';
import axiosAuth from '@/lib/axiosAuth';
import { handleError } from '../function/handleError';

export const postResendOtp = async (
  setErrorMessage: Dispatch<SetStateAction<string>>,
  email: string,
) => {
  try {
    const response = await axiosAuth(`/auth/otp/resend`, {
      method: 'POST',
      data: {
        email,
      },
    });

    if (response.data.success) {
      if (response.status === 200) {
        return response.data.response;
      }
    }
    /*     return data */
  } catch (error) {
    setErrorMessage(handleError(error));
  }

  return null;
};
