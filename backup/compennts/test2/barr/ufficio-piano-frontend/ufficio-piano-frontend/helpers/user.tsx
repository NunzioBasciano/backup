import { Dispatch, SetStateAction } from 'react';
import Cookies from 'js-cookie';
import axiosAuth from '@/lib/axiosAuth';
import { handleError } from './function/handleError';
import { UserProps } from '@/types/user';

export const getUsers = async (
  setErrorMessage: Dispatch<SetStateAction<string>>,
  /*  level_id?: number, */
): Promise<UserProps[] | null> => {
  try {
    const storedToken = Cookies.get('auth_token');
    const response = await axiosAuth(`users`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${storedToken}`,
      },
    });

    if (response.data.success) {
      if (response.status === 200) {
        return response.data.response;
        /*  const filteredUser = data.filter((el: any) => {
          return el.level.id === level_id;
        });
        return filteredUser.length > 0 ? filteredUser : null;
      } */

        /*     
      return null;
      /*   setErrorMessage(handleError(response)); */
      }
    }
    /*     return data */
  } catch (error) {
    setErrorMessage(handleError(error));
  }

  return null;
};

export const postUser = async (
  level_id: number,
  data: any,
  setErrorMessage: Dispatch<SetStateAction<string>>,
  router: any,
) => {
  try {
    const storedToken = Cookies.get('auth_token');
    const response = await axiosAuth(`users/add/${level_id}`, {
      data: {
        firstname: data.firstname,
        lastname: data.lastname,
        email: data.email,
      },
      method: 'POST',
      headers: {
        Authorization: `Bearer ${storedToken}`,
      },
    });

    if (response.data.success) {
      if (response.status === 200) {
        alert('Utente creato con successo');
        router.push('/users');
      }
      return response;
    } else {
      setErrorMessage(handleError(response));
    }
  } catch (error) {
    setErrorMessage(handleError(error));
  }
};
