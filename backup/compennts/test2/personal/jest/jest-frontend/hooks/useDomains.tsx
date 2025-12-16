"use client";

import { DOM_QUERY_KEYS } from "@/constants";
import axiosAuth from "@/lib/axiosAuth";
import { DomainsFetchProps } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";

export const UseFetchDomains = (name: string) => {
  const { data, isFetching, refetch, error } = useQuery<
    AxiosResponse<DomainsFetchProps, Error>
  >({
    queryKey: DOM_QUERY_KEYS[name],
    queryFn: async () => {
      return await axiosAuth.get(`${process.env.API_BASE_URL}/domains/${name}`);
    },
  });

  if (error) {
    console.log(DOM_QUERY_KEYS[name], error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isFetching, refetch };
};

// export const UseTest = () => {
//   const dates = useQueries({
//     queries: [
//       {
//         queryKey: DOM_QUERY_KEYS['invoice_type'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/domains/invoice_type`)
//         }
//       },
//       {
//         queryKey: DOM_QUERY_KEYS['payment_mode'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/domains/payment_mode`)
//         }
//       },
//       {
//         queryKey: DOM_QUERY_KEYS['invoice_status'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/domains/invoice_status`)
//         }
//       },
//       {
//         queryKey: DOM_QUERY_KEYS['no_iva_type'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/domains/no_iva_type`)
//         }
//       },
//       {
//         queryKey: ['companies'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/clients?per_page=${CLIENTS_PER_PAGE}&page=1&type=1`)
//         }
//       },
//       {
//         queryKey: ['consultants'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/clients?per_page=${CLIENTS_PER_PAGE}&page=1&type=2`)
//         }
//       },
//       {
//         queryKey: ['persons'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/clients?per_page=${CLIENTS_PER_PAGE}&page=1&type=3`)
//         }
//       },
//       {
//         queryKey: ['invoice_service'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/services?per_page=${SERVICES_PER_PAGE}&page=1&mode=invoiced`)
//         }
//       },
//       {
//         queryKey: ['uninvoice_service'],
//         queryFn: async () => {
//           return await axiosAuth.get(`${process.env.API_BASE_URL}/services?per_page=${SERVICES_PER_PAGE}&page=1&mode=uninvoiced`)
//         }
//       }
//     ]
//   })
//   return dates
// }
