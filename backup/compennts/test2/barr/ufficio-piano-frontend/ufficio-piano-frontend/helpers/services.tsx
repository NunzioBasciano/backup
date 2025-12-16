import axiosAuth from '@/lib/axiosAuth';
import { ServicesCategoriesProps } from '@/types/logged/services-page/ServicesCategoriesProps';
import { Dispatch, SetStateAction } from 'react';
import { handleError } from './function/handleError';
import { FormNewServiceProps } from '@/types/logged/services-page/formNewServiceProps';
import { ServiceItem } from '@/types/logged/services-page/ServiceItemProps';
import { DefaultProps } from '@/types/logged/registry/defaultProps';

export const getServices = async (
  setErrorMessage: Dispatch<SetStateAction<string>>,
  search?: string,
): Promise<ServicesCategoriesProps[] | null> => {
  try {
    let response;
    if (search) {
      response = await axiosAuth(`services?search=${search}`, {
        method: 'GET',
      });
    } else {
      response = await axiosAuth(`services`, {
        method: 'GET',
      });
    }

    if (response?.data.success) {
      if (response.status === 200) {
        return response.data.response;
      }
    }
  } catch (error) {
    setErrorMessage(handleError(error));
  }

  return null;
};

export const getService = async (
  id: number,
  setErrorMessage: Dispatch<SetStateAction<any>>,
): Promise<ServiceItem[] | null> => {
  try {
    const response = await axiosAuth(`services/${id}`, {
      method: 'GET',
    });

    if (response?.data.success) {
      if (response.status === 200) {
        return response.data.response;
      }
    }
  } catch (error) {
    setErrorMessage(handleError(error));
  }

  return null;
};

export const postService = async (
  data: FormNewServiceProps,
  setErrorMessage: Dispatch<SetStateAction<any>>,
) => {
  try {
    const response = await axiosAuth('services', {
      method: 'POST',
      data: data,
    });
    if (response.data.success) {
      return response;
    }
  } catch (error) {
    setErrorMessage(handleError(error));
  }
};

export const patchService = async (
  id: number,
  data: FormNewServiceProps,
  setErrorMessage: Dispatch<SetStateAction<any>>,
) => {
  try {
    const response = await axiosAuth(`services/${id}`, {
      method: 'PATCH',
      data: data,
    });
    if (response.data.success) {
      return response;
    }
  } catch (error) {
    setErrorMessage(handleError(error));
  }
};
