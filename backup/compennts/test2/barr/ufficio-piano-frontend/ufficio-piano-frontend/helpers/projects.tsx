'use client';
import axiosAuth from '@/lib/axiosAuth';
import { handleError } from './function/handleError';
import { Dispatch, SetStateAction, useEffect } from 'react';
import {
  ProjectProps,
  ProjectResponseProps,
} from '@/types/logged/projects/projectProps';
import { ActionsProps } from '@/types/logged/projects/actions';
import { ProjectActionProps } from '@/types/logged/projects/ProjectActionProps';
import axios, { AxiosResponse } from 'axios';
import { useMutation, useQuery } from '@tanstack/react-query';
import { NewProjectFormProps } from '@/types/logged/projects/newProjectFormProps';

export const getProjects =
  async () /*   page?: number | null  */ /* setErrorMessage: Dispatch<SetStateAction<string>>,
  search?: string,
  */
  : Promise<ProjectResponseProps | null> => {
    try {
      let response;
      /*  if (page) {
      response = await axiosAuth(`projects?page=${page}`, {
        method: 'GET',
      });
    } else  */ {
        response = await axiosAuth('projects', {
          method: 'GET',
        });
      }

      if (response?.data.success) {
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
      /*    setErrorMessage(handleError(error)); */
    }

    return null;
  };

interface UseFetchProjectsProps {
  page?: number;
  perPage?: number;
  active?: boolean;
}
interface Response {
  success: boolean;
  response: ProjectResponseProps;
}
export const UseFetchProjects = ({
  page,
  perPage = 25,
  active,
}: UseFetchProjectsProps = {}) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<Response>
  >({
    queryKey: ['projects', page ?? 'all', perPage, active],
    queryFn: async () => {
      let url = `/projects`;

      if (typeof page === 'number') {
        const params = new URLSearchParams({
          page: String(page),
          per_page: String(perPage),
        });
        if (active !== undefined) {
          params.append('active', String(active));
        }
        url += `?${params.toString()}`;
      } else {
        const params = new URLSearchParams({
          per_page: '9999',
        });
        if (active !== undefined) {
          params.append('active', String(active));
        }
        url += `?${params.toString()}`;
      }

      return await axiosAuth(url, { method: 'GET' });
    },
  });

  if (error && (error as any).response?.status !== 401) throw new Error();

  const projectsData = data?.data.response;

  return {
    data: projectsData?.data,
    total: projectsData?.total,
    perPage: projectsData?.per_page,
    isLoading,
    isFetching,
    refetch,
  };
};

interface ResponseProjecsList {
  success: boolean;
  response: ResponseList[];
}

export interface ResponseList {
  id: number;
  name: string;
}

export const UseFetchProjectsList = () => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ResponseProjecsList>
  >({
    queryKey: ['projects'],
    queryFn: async () => {
      let url = `/projects/list`;

      return await axiosAuth(url, { method: 'GET' });
    },
  });

  if (error && (error as any).response?.status !== 401) throw new Error();

  const projectsListData = data?.data.response;

  return {
    data: projectsListData,
    isLoading,
    isFetching,
    refetch,
  };
};

interface UseFetchProjectProps {
  id: number | null;
}

interface ResponseProject {
  success: boolean;
  response: ProjectProps;
}

export const UseFetchProject = ({ id }: UseFetchProjectProps) => {
  const isEnabled = typeof id === 'number' && id > 0;
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ResponseProject>
  >({
    queryKey: ['projects', id],
    queryFn: async () => {
      const url = `/projects/${id}`;

      return await axiosAuth(url, {
        method: 'GET',
      });
    },
    enabled: isEnabled,
  });

  if (error && (error as any).response?.status !== 401) throw new Error();

  const projectData = data?.data.response;

  return {
    data: projectData,
    isLoading,
    isFetching,
    refetch,
  };
};

export const UsePostProjects = () => {
  const {
    mutate: postProjects,
    isSuccess,
    isError,
    error,
    data,
  } = useMutation<AxiosResponse<Response>, Error, NewProjectFormProps>({
    mutationFn: async (data) => {
      return await axiosAuth('projects/add', {
        method: 'POST',
        data: data,
      });
    },
  });

  if (error) console.log('POST SERVICES', error);

  return { postProjects, isSuccess, isError, data };
};

export const getProject = async (id: number): Promise<any | null> => {
  try {
    const response = await axiosAuth(`projects/${id}`, {
      method: 'GET',
    });
    return response.data.response;
  } catch (error) {}

  return null;
};

export const getProjectActions = async (
  id: number,
  id_action: number,
  filter?: string,
): Promise<ProjectActionProps | null> => {
  try {
    const response = await axiosAuth(
      `projects/${id}/${id_action}?search=${filter}`,
      {
        method: 'GET',
      },
    );
    return response.data.response;
  } catch (error) {}

  return null;
};

export const postProject = async (
  data: any,
  setErrorMessage: Dispatch<SetStateAction<any>>,
) => {
  try {
    const response = await axiosAuth('projects/add', {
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

export const postCustomerProject = async (
  id_customer: number,
  data: any,
  setErrorMessage: React.Dispatch<React.SetStateAction<string>>,
) => {
  try {
    const response = await axiosAuth(`projects/customer/${id_customer}`, {
      method: 'POST',
      data: data,
    });
    if (response.data.success) {
      return response;
    }
  } catch (error) {
    setErrorMessage(handleError(error));
    throw error;
  }
};

export const patchProject = async (
  id: number,
  data: any,
  setErrorMessage: Dispatch<SetStateAction<any>>,
) => {
  try {
    const response = await axiosAuth(`projects/edit/${id}`, {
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
