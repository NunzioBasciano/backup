import axiosAuth from '@/lib/axiosAuth';
import { MunicipalityProps } from '@/types/logged/users/tabContentBody';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useEffect } from 'react';

interface UseFetchDomainsProps {
  param: string;
}
interface Response {
  success: boolean;
  response: MunicipalityProps[];
}
interface DomainsResponseProps {
  municipalities: MunicipalityProps[];
}

export const useFetchDomains = ({ param }: UseFetchDomainsProps) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<Response>
  >({
    queryKey: ['domains', param],

    queryFn: async () => {
      const url = `/domains/${param}`;

      return await axiosAuth(url, {
        method: 'GET',
      });
    },
  });
  if (error) {
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [param, refetch]);

  return {
    data: data?.data.response,
    isLoading,
    isFetching,
    refetch,
  };
};
