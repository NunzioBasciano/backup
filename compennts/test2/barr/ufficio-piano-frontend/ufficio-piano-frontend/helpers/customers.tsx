import axiosAuth from '@/lib/axiosAuth';
import { Dispatch, SetStateAction } from 'react';
import { handleError } from './function/handleError';
import { formError } from './function/formError';
import { CustomerPaginationResponsProps } from '@/types/logged/registry/CustomerPaginationResponse';
import { CustomersProps } from '@/types/logged/registry/CustomersProps';

export const getCustomers = async (
  setErrorMessage: Dispatch<SetStateAction<string>>,
  search?: string,
  page?: number,
  municipality_id?: number,
): Promise<CustomerPaginationResponsProps | null> => {
  try {
    let response;
    if (search) {
      response = await axiosAuth(`customers?search=${search}`, {
        method: 'GET',
      });
    } else if (municipality_id) {
      response = await axiosAuth(
        `customers?municipality_id=${municipality_id}`,
        {
          method: 'GET',
        },
      );
    } else if (page) {
      response = await axiosAuth(`customers?page=${page}`, {
        method: 'GET',
      });
    } else {
      response = await axiosAuth(`customers`, {
        method: 'GET',
      });
    }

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

export const getCustomer = async (
  id: number,
): Promise<CustomersProps | null> => {
  try {
    const response = await axiosAuth(`customers/${id}`, {
      method: 'GET',
    });
    return response.data.response;
  } catch (error) {}

  return null;
};

export const postCustomer = async (
  data: any,
  setErrorMessage: Dispatch<SetStateAction<any>>,
  /*   
  router: any, */
) => {
  try {
    const response = await axiosAuth('customers', {
      method: 'POST',
      data: data,
    });
    if (response.data.success) {
      if (response.status === 200) {
        return response;
      }
    } else {
      setErrorMessage(handleError(response));
    }
  } catch (error) {
    console.log(error);
    setErrorMessage(formError(error));
    /*   setErrorMessage(handleError(error)); */
  }
};

export const patchCustomer = async (
  id: number,
  data: any,
  setErrorMessage: Dispatch<SetStateAction<any>>,
  /*   
  router: any, */
) => {
  try {
    const response = await axiosAuth(`customers/${id}`, {
      method: 'PATCH',
      data: data,
    });
    if (response.data.success) {
      if (response.status === 200) {
        return response;
      }
    } else {
      setErrorMessage(handleError(response));
    }
  } catch (error) {
    setErrorMessage(formError(error));
    /*   setErrorMessage(handleError(error)); */
  }
};
