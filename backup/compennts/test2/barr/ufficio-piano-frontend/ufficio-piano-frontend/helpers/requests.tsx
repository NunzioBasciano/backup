'use client';
import axiosAuth from '@/lib/axiosAuth';
import { MunicipalityProps } from '@/types/logged/users/tabContentBody';
import { CompanyProps } from '@/types/logged/vouchers/newVoucher';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useEffect } from 'react';

interface Response {
  success: boolean;
  response: RequestsResponseProps;
}
export interface RequestsResponseProps {
  current_page: number;
  data: RequestsProps[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  next_page_url: number;
  path: string;
  per_page: number;
  prev_page_url: number;
  to: number;
  total: number;
}

export interface RequestsProps {
  id: number;
  amount: number;
  beneficiary: {
    customer_id: number;
    project_customer_id: number;
    name: string;
    municipality: MunicipalityProps;
    firstname?: string;
    lastname?: string;
  };
  cig: string;
  company: CompanyProps;
  created_at: string;
  grant_amount: number;
  grant_det: string;
  is_flat_rate: boolean;
  issue_date_from: string;
  issue_date_to: string;
  project: {
    id: number;
    name: string;
    cup?: string;
  };
  status: 0 | 1 | 2 | 3;
  updated_at: string;
  voucher_code: string;
}

interface UseFetchRequestsProps {
  page?: number;
  search?: string;
  project_id?: number;
  municipality_id?: number;
}

export const UseFetchVouchersRequests = ({
  page,
  search = '',
  project_id,
  municipality_id,
}: UseFetchRequestsProps) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<Response>
  >({
    queryKey: [page, search, project_id, municipality_id],

    queryFn: async () => {
      let url = `/vouchers/requests?per_page=${25}${
        page ? '&page=' + page : ''
      }${search ? '&search=' + search : ''}${
        project_id ? '&project_id=' + project_id : ''
      }${municipality_id ? '&municipality_id=' + municipality_id : ''}`;

      return await axiosAuth(url, {
        method: 'GET',
      });
    },
  });
  if (error) {
    console.log(error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [search, refetch, project_id, municipality_id, page]);

  const requests = data?.data.response;
  return {
    data: data?.data.response.data,
    total: requests?.total,
    totalPage: requests?.last_page,
    isLoading,
    isFetching,
    refetch,
  };
};

interface UseFetchRequestProps {
  id?: number;
}

interface ResponseVoucherRequest {
  success: boolean;
  response: RequestsProps;
}

export const UseFetchVoucherRequests = ({ id }: UseFetchRequestProps) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ResponseVoucherRequest>
  >({
    queryKey: [id],

    queryFn: async () => {
      let url = `/vouchers/${id}`;

      return await axiosAuth(url, {
        method: 'GET',
      });
    },
  });
  if (error) {
    console.log(error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [id, refetch]);
  const request = data?.data.response;
  const status = request?.status;
  return {
    data: request,
    isLoading,
    isFetching,
    refetch,
    status,
  };
};

interface ResponsePost {
  success: boolean;
  response: string;
}

interface UsePostRequestProps {
  voucherId: number;
  requestStatus: '2' | '3';
}

export const UsePostRequest = () => {
  const {
    mutateAsync: postRequest,
    isSuccess,
    isError,
    error,
    data,
  } = useMutation<AxiosResponse<ResponsePost>, Error, UsePostRequestProps>({
    mutationFn: async ({ requestStatus, voucherId }) => {
      const endpoint =
        requestStatus === '2'
          ? `/vouchers/${voucherId}/completed`
          : `/vouchers/${voucherId}/payed`;

      return await axiosAuth(endpoint, {
        method: 'POST',
        data: { requestStatus, voucherId },
      });
    },
  });
  const message = data?.data.response;

  if (error) console.error('POST SERVICES', error);

  return { postRequest, isSuccess, isError, data, message };
};
