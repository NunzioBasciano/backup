import axiosAuth from '@/lib/axiosAuth';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError, AxiosResponse } from 'axios';
import { useEffect } from 'react';
import { handleError } from './function/handleError';
import { NewVoucherProps } from '@/types/logged/vouchers/newVoucher';
import { EditVoucherProps } from '@/app/(logged)/voucher/[id]/edit/page';
import { DefaultProps } from '@/types/logged/registry/defaultProps';

interface Response {
  success: boolean;
  response: VoucherResponseProps;
}
export interface VoucherResponseProps {
  current_page: number;
  data: VoucherProps[];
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
export interface VoucherProps {
  id: number;
  voucher_code: string;
  project_customer_id: number;
  cig: string;
  amount: number;
  grant_det: string;
  issue_date_from: string;
  issue_date_to: string;
  is_flat_rate: /*  0 | 1; */ boolean;
  grant_amount: number;
  beneficiary: {
    customer_id: number;
    firstname: string;
    lastname: string;
  };
  project: {
    id: number;
    name: string;
  };
  services: ServicesVoucherProps[];
  created_at: string;
  updated_at: string;
}

interface ServicesVoucherProps {
  id: number;
  service_name: string;
  hours: number;
  total: number;
}

interface UseFetchVouchersProps {
  page: number;
  search?: string;
  issue_date_from?: string;
  issue_date_to?: string;
}

export const UseFetchVouchers = ({
  page,
  search = '',
  issue_date_from,
  issue_date_to,
}: UseFetchVouchersProps) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<Response>
  >({
    queryKey: ['vouchers', page, search, issue_date_from, issue_date_to],

    queryFn: async () => {
      const url = `/vouchers?page=${page}&search=${search}&issue_date_from=${issue_date_from}&issue_date_to=${issue_date_to}`;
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
  }, [search, refetch]);

  const vouchers = data?.data.response;
  return {
    data: data?.data.response.data,
    total: vouchers?.total,
    perPage: data?.data.response.per_page,
    isLoading,
    isFetching,
    refetch,
  };
};

export interface VoucherDetail {
  id: number;
  voucher_code: string;
  cig: string;
  grant_det: string;
  issue_date_from: string; // oppure Date, se convertito
  issue_date_to: string; // oppure Date
  amount: number;
  grant_amount: number;
  remaining: number;
  is_flat_rate: boolean;
  created_at: string; // oppure Date
  updated_at: string; // oppure Date
  project: {
    id: number;
    cup: string;
    name: string;
  };
  beneficiary: {
    customer_id: number;
    project_customer_id: number;
    firstname: string;
    lastname: string;
    tutor: string | null;
  };
  company: {
    id: number | null;
    name: string | null;
  };
  services: {
    id: number;
    service_name: string;
    hours: number;
    total: number;
  }[];
}

interface ResponseVoucher {
  success: boolean;
  response: VoucherDetail;
}

export const UseFetchVoucher = (id: number) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ResponseVoucher>
  >({
    queryKey: ['vouchers', id],

    queryFn: async () => {
      const url = `/vouchers/${id}`;

      return await axiosAuth(url, {
        method: 'GET',
      });
    },
  });
  if (error) {
    if ((error as any).response.status !== 401) throw new Error();
  }
  const voucher = data?.data.response;

  return {
    data: voucher,
    isLoading,
    isFetching,
    refetch,
  };
};

interface ResponseBeneficiary {
  success: boolean;
  response: Beneficiaries[];
}

interface Beneficiaries {
  project_customer_id: number;
  name: string;
}

interface UseFetchBeneficiesVouchersProps {
  projectId?: number;
}

export const UseFetchBeneficiariesVouchers = ({
  projectId,
}: UseFetchBeneficiesVouchersProps) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ResponseBeneficiary>
  >({
    queryKey: ['vouchers', projectId],

    queryFn: async () => {
      let url = `/vouchers/beneficiaries`;

      if (projectId) {
        url = `/vouchers/beneficiaries?project_id=${projectId}`;
      } else {
        url = url;
      }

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
  }, [refetch]);

  const beneficiaries = data?.data.response;
  return {
    data: beneficiaries,
    isLoading,
    isFetching,
    refetch,
  };
};

interface ResponseBeneficiaries {
  success: boolean;
  response: {
    beneficiary: Beneficiaries;
    project: {
      name: string;
      project_id: number;
    };
    services: BeneficiaryServices[];
  };
}

interface BeneficiaryServices {
  project_customer_service_id: number;
  service_name: string;
  hours: number;
  total: number;
}

export const UseFetchBeneficiaryVouchers = (
  beneficiary_id: number,
  enabled: boolean = true,
) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ResponseBeneficiaries>
  >({
    queryKey: ['vouchers', beneficiary_id],

    queryFn: async () => {
      const url = `/vouchers/beneficiaries/${beneficiary_id}`;

      return await axiosAuth(url, {
        method: 'GET',
      });
    },
    enabled: enabled,
  });
  if (error) {
    console.log(error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  const beneficiaryServices = data?.data.response;

  return {
    data: beneficiaryServices,
    isLoading,
    isFetching,
    refetch,
  };
};

interface ResponseVoucherPost {
  success: boolean;
  response: string;
}

type UsePostVoucherProps = {
  setErrorMessage?: React.Dispatch<React.SetStateAction<any>>;
};

export const UsePostVoucher = ({ setErrorMessage }: UsePostVoucherProps) => {
  const {
    mutateAsync: postVoucher,
    isSuccess,
    isError,
    error,
  } = useMutation<
    AxiosResponse<ResponseVoucherPost>,
    AxiosError,
    NewVoucherProps
  >({
    mutationFn: async (data) => {
      return await axiosAuth('vouchers/add', {
        method: 'POST',
        data: data,
      });
    },
    onError: (error) => {
      console.log(error);
      if (setErrorMessage) {
        setErrorMessage(handleError(error));
      }
    },
  });

  return {
    postVoucher,
    isSuccess,
    isError,
    error,
  };
};

export interface UsePatchVoucherProps {
  setErrorMessage: (error: any) => void;
  id: number;
}

export const UsePatchVoucher = ({
  setErrorMessage,
  id,
}: UsePatchVoucherProps) => {
  const {
    mutateAsync: patchVoucher,
    isSuccess,
    isError,
    error,
  } = useMutation<AxiosResponse<any>, AxiosError, EditVoucherProps>({
    mutationFn: async (data) => {
      return await axiosAuth(`vouchers/${id}`, {
        method: 'PATCH',
        data: data,
      });
    },
    onError: (error) => {
      if (setErrorMessage) {
        setErrorMessage(handleError(error));
      }
    },
  });

  return {
    patchVoucher,
    isSuccess,
    isError,
    error,
  };
};

export interface CompanyList {
  id: number;
  municipality: DefaultProps;
  name: string;
}

interface ResponseCompanyList {
  success: boolean;
  response: CompanyList[];
}

export const UseFetchVoucherCompany = () => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ResponseCompanyList>
  >({
    queryKey: ['vouchers'],

    queryFn: async () => {
      const url = `/vouchers/companies`;

      return await axiosAuth(url, {
        method: 'GET',
      });
    },
  });
  if (error) {
    if ((error as any).response.status !== 401) throw new Error();
  }

  const companyList = data?.data.response;

  return {
    data: companyList,
    isLoading,
    isFetching,
    refetch,
  };
};
