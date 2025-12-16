"use client";

import { QUERY_KEYS } from "@/constants";
import axiosAuth from "@/lib/axiosAuth";
import {
  ComapnyServicesByTypeFetchProps,
  CompanyFetchProps,
  CompanyServicesFetchProps,
  CompanyServicesTypeFetchProps,
  UserCompanyProps,
} from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { Session } from "next-auth";
import { useEffect } from "react";
import { useUpdateEffect } from "usehooks-ts";

export const UseFetchCompanies = () => {
  const { data, isFetching, refetch, error } = useQuery<
    AxiosResponse<CompanyFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.COMPANIES,
    queryFn: async () => {
      return await axiosAuth.get(`${process.env.API_BASE_URL}/companies`);
    },
  });

  if (error) {
    console.log(QUERY_KEYS.COMPANIES, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isFetching, refetch };
};

export interface UseUpdateCompanyProps {
  logo?: string;
  ragione_sociale?: string;
  codice_fiscale?: string;
  partita_iva?: string;
  comune_legale?: string;
  provincia_legale?: string;
  cap_legale?: string;
  indirizzo_legale?: string;
  comune_operativa?: string;
  provincia_operativa?: string;
  cap_operativa?: string;
  indirizzo_operativa?: string;
  telefono?: string;
  mobile?: string;
  pec?: string;
  coordinate_bancarie?: string;
  email?: string;
  sito_web?: string;
  tipo_fattura?: number;
  attestato?: number;
  id_paese?: string;
  id_codice?: string;
  dom_regime_fiscale_id?: number;
  iscrizione_rea_ufficio?: string;
  iscrizione_rea_numero?: string;
  dom_stato_liquidazione_id?: number;
  users?: UserCompanyProps[];
}

export const UseUpdateCompany = (companyId?: number) => {
  const {
    mutate: updateCompany,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: UseUpdateCompanyProps) => {
      return await axiosAuth.patch(
        `${process.env.API_BASE_URL}/companies/${companyId}`,
        {
          logo: props.logo,
          ragione_sociale: props.ragione_sociale,
          codice_fiscale: props.codice_fiscale,
          partita_iva: props.partita_iva,
          comune_legale: props.comune_legale,
          provincia_legale: props.provincia_legale,
          cap_legale: props.cap_legale,
          indirizzo_legale: props.indirizzo_legale,
          comune_operativa: props.comune_operativa,
          provincia_operativa: props.provincia_operativa,
          cap_operativa: props.cap_operativa,
          indirizzo_operativa: props.indirizzo_operativa,
          telefono: props.telefono,
          mobile: props.mobile,
          pec: props.pec,
          coordinate_bancarie: props.coordinate_bancarie,
          email: props.email,
          sito_web: props.sito_web,
          tipo_fattura: props.tipo_fattura,
          attestato: props.attestato,
          id_paese: props.id_paese,
          id_codice: props.id_codice,
          dom_regime_fiscale_id: props.dom_regime_fiscale_id,
          iscrizione_rea_ufficio: props.iscrizione_rea_ufficio,
          iscrizione_rea_numero: props.iscrizione_rea_numero,
          dom_stato_liquidazione_id: props.dom_stato_liquidazione_id,
          users: props.users?.filter((user) => {
            if (user.id) {
              return {
                id: user.id,
                level: user.level,
              };
            }
          }),
        }
      );
    },
  });

  if (error) console.log("UPDATE COMPANY", error);

  return { updateCompany, isSuccess, isError };
};

export const UsePostCompany = () => {
  const {
    mutate: postCompany,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: UseUpdateCompanyProps) => {
      return await axiosAuth.post(`${process.env.API_BASE_URL}/companies`, {
        logo: props.logo,
        ragione_sociale: props.ragione_sociale,
        codice_fiscale: props.codice_fiscale,
        partita_iva: props.partita_iva,
        comune_legale: props.comune_legale,
        provincia_legale: props.provincia_legale,
        cap_legale: props.cap_legale,
        indirizzo_legale: props.indirizzo_legale,
        comune_operativa: props.comune_operativa,
        provincia_operativa: props.provincia_operativa,
        cap_operativa: props.cap_operativa,
        indirizzo_operativa: props.indirizzo_operativa,
        telefono: props.telefono,
        mobile: props.mobile,
        pec: props.pec,
        coordinate_bancarie: props.coordinate_bancarie,
        email: props.email,
        sito_web: props.sito_web,
        tipo_fattura: props.tipo_fattura,
        attestato: props.attestato,
        id_paese: props.id_paese,
        id_codice: props.id_codice,
        dom_regime_fiscale_id: props.dom_regime_fiscale_id,
        iscrizione_rea_ufficio: props.iscrizione_rea_ufficio,
        iscrizione_rea_numero: props.iscrizione_rea_numero,
        dom_stato_liquidazione_id: props.dom_stato_liquidazione_id,
        users: props.users?.map((user) => {
          return {
            id: user.id,
            level: user.level,
          };
        }),
      });
    },
  });

  if (error) console.log("POST COMPANY", error);

  return { postCompany, isSuccess, isError };
};

// Company services

export const UseFetchCompanyServicesCatsTot = (session?: Session) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ComapnyServicesByTypeFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.COMPANY_SERVICES_CATS_TOT,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/companies/services/cats/tot`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.COMPANY_SERVICES_CATS_TOT, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching };
};

export const UseFetchCompanyServicesCatTot = (
  categoryId?: number,
  session?: Session
) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ComapnyServicesByTypeFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.COMPANY_SERVICES_CAT_TOT,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/companies/services/cat/${categoryId}/tot`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.COMPANY_SERVICES_CAT_TOT, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseFetchCompanyServicesType = (session?: Session) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<CompanyServicesTypeFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.COMPANY_TYPE_SERVICES,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/companies/services`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.COMPANY_TYPE_SERVICES, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching };
};

export const UseFetchCategoryCompanyServices = (session?: Session) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<CompanyServicesFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.CATEGORY_COMPANY_SERVICES,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/companies/services/cats`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.CATEGORY_COMPANY_SERVICES, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching };
};

export const UseFetchCategoryCompanyServicesType = (
  categoryId: number,
  session?: Session
) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<CompanyServicesTypeFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.CATEGORY_COMPANY_TYPE_SERVICES,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/companies/services/cat/${categoryId}`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.CATEGORY_COMPANY_TYPE_SERVICES, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching };
};

export const UseFetchCompanyServicesByType = (serviceTypeId: number) => {
  const { data, isLoading, isFetching, error } = useQuery<
    AxiosResponse<ComapnyServicesByTypeFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.COMPANY_SERVICES_BY_TYPE,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/companies/services/${serviceTypeId}`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.COMPANY_SERVICES_BY_TYPE, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isLoading, isFetching };
};

export const UseGetCompanyServicesByType = (session?: Session) => {
  // NOT USED
  const queryClient = useQueryClient();

  const {
    data: services,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: QUERY_KEYS.COMPANY_SERVICES_BY_TYPE,
    queryFn: () => {
      return queryClient.getQueryData<
        AxiosResponse<ComapnyServicesByTypeFetchProps, Error>
      >(QUERY_KEYS.COMPANY_SERVICES_BY_TYPE);
    },
    enabled: false,
  });

  useUpdateEffect(() => {
    queryClient.setQueryData(QUERY_KEYS.COMPANY_SERVICES_BY_TYPE, null);
  }, [session]);

  return { data: services?.data.response, isLoading, isFetching };
};
