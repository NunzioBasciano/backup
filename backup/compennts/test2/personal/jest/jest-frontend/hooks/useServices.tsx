"use client";

import { QUERY_KEYS, SERVICES_PER_PAGE } from "@/constants";
import axiosAuth from "@/lib/axiosAuth";
import {
  PrcErg,
  ServicesFetchProps,
  ServicesListFetchProps,
  ServicesTypeFetchProps,
} from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { Session } from "next-auth";
import { useEffect } from "react";

export interface UseFetchServicesProps {
  mode: string;
  page: number;
  orderby?: string; //'services' | 'clients' | 'data' | 'importo' | ''
  order?: string; //'ASC' | 'DESC'
  id_client?: number;
  ids?: number[];
  search?: string;
  exp?: string;
  session?: Session;
}

export const UseFetchServices = ({
  mode,
  page,
  orderby,
  order,
  id_client,
  search,
  session,
}: UseFetchServicesProps) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ServicesListFetchProps, Error>
  >({
    queryKey:
      mode === "invoiced"
        ? QUERY_KEYS.SERVICES_INVOICED.concat(search)
        : QUERY_KEYS.SERVICES_UNINVOICED.concat(search),
    queryFn: async () => {
      return await axiosAuth.get(
        `${
          process.env.API_BASE_URL
        }/services?per_page=${SERVICES_PER_PAGE}&page=${page}&mode=${mode}&orderby=${orderby}&order=${order}&search=${
          search ?? ""
        }${id_client ? "&id_client=" + id_client : ""}`
      );
    },
  });

  if (error) {
    console.log(
      mode === "invoiced"
        ? QUERY_KEYS.SERVICES_INVOICED.concat(search)
        : QUERY_KEYS.SERVICES_UNINVOICED.concat(search),
      error
    );
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, page, orderby, order, id_client, search, refetch]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseFetchService = (idService: string) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ServicesFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.SERVICE,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/services/${idService}`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.SERVICE, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [idService, refetch]);

  return { data: data?.data.response[0], isLoading, isFetching };
};
export interface UseUpdateServicesProps {
  id_client?: number;
  rag_soc_client?: string;
  type_service?: number;
  date?: string;
  exp_date?: string;
  importo: number;
  note?: string;
  residuo?: number;
  fatturato?: number;
  isPrcErg?: boolean;
  ero_pro?: PrcErg[];
}

export const UseUpdateServices = (serviceId?: number) => {
  const {
    mutate: updateServices,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: UseUpdateServicesProps) => {
      return await axiosAuth.patch(
        `${process.env.API_BASE_URL}/services/${serviceId}`,
        {
          id_client: props.id_client,
          type_service: props.type_service,
          created_at: props.date,
          exp_date: props.exp_date,
          importo: props.importo,
          note: props.note,
          residuo: props.residuo,
          ero_pro: props.ero_pro?.map((item) => {
            return {
              id: item.id ?? null,
              ruolo: item.ruolo,
              costo: item.costo,
              quota: item.quota,
              percentuale: item.percentuale,
              pagato: item.pagato,
            };
          }),
        }
      );
    },
  });

  if (error) console.log("UPDATE SERVICES", error);

  return { updateServices, isSuccess, isError };
};

export const UsePostServices = () => {
  const {
    mutate: postServices,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: UseUpdateServicesProps) => {
      return await axiosAuth.post(`${process.env.API_BASE_URL}/services`, {
        id_client: props.id_client,
        type_service: props.type_service,
        date: props.date,
        exp_date: props.exp_date,
        importo: props.importo,
        note: props.note,
        residuo: props.residuo,
        fatturato: 0,
        ero_pro: props.ero_pro?.map((item) => {
          return {
            id: item.id ?? null,
            ruolo: item.ruolo,
            costo: item.costo,
            quota: item.quota,
            percentuale: item.percentuale,
            pagato: item.pagato,
          };
        }),
      });
    },
  });

  if (error) console.log("POST SERVICES", error);

  return { postServices, isSuccess, isError };
};

export const UseDeleteService = () => {
  const {
    mutate: deleteService,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (serviceId?: number) => {
      return await axiosAuth.delete(
        `${process.env.API_BASE_URL}/services/${serviceId}`
      );
    },
  });

  if (error) console.log("DELETE SERVICE", error);

  return { deleteService, isSuccess, isError };
};

export const UseFetchServicesType = (session?: Session) => {
  const { data, isFetching, refetch, error } = useQuery<
    AxiosResponse<ServicesTypeFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.SERVICES_BY_TYPE,
    queryFn: async () => {
      return await axiosAuth.get(`${process.env.API_BASE_URL}/services/type`);
    },
  });

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  if (error) {
    console.log(QUERY_KEYS.SERVICES_BY_TYPE, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isFetching, refetch };
};

export interface UseUpdateServicesType {
  dom_cat_service_type_id?: number;
  description?: string;
  note?: string;
  is_active?: number;
  company_id?: number;
}

export const UseUpdateServicesType = (serviceId?: number) => {
  const {
    mutate: updateServicesType,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async ({
      dom_cat_service_type_id,
      description,
      note,
      is_active,
      company_id,
    }: UseUpdateServicesType) => {
      return await axiosAuth.patch(
        `${process.env.API_BASE_URL}/services/type/${serviceId}`,
        {
          dom_cat_service_type_id: dom_cat_service_type_id,
          description: description,
          note: note,
          is_active: is_active,
          company_id: company_id,
        }
      );
    },
  });

  if (error) console.log("UPDATE SERVICES TYPE", error);

  return { updateServicesType, isSuccess, isError, error: error as any };
};

export const UsePostServicesType = () => {
  const {
    mutate: postServicesType,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async ({
      dom_cat_service_type_id,
      description,
      note,
      is_active,
      company_id,
    }: UseUpdateServicesType) => {
      return await axiosAuth.post(`${process.env.API_BASE_URL}/services/type`, {
        dom_cat_service_type_id: dom_cat_service_type_id,
        description: description,
        note: note,
        is_active: is_active,
        company_id: company_id,
      });
    },
  });

  if (error) console.log("POST SERVICES TYPE", error);

  return { postServicesType, isSuccess, isError, error };
};

export const UseExportAllServices = async (
  { mode, page, orderby, order, id_client, search, exp }: UseFetchServicesProps,
  count: number
) => {
  const loadingEnabled = new CustomEvent("exp:loading-enabled");
  const loadingDisabled = new CustomEvent("exp:loading-disabled");
  window.dispatchEvent(loadingEnabled);

  const response = await axiosAuth({
    url: `${process.env.API_BASE_URL}/services?per_page=${SERVICES_PER_PAGE}${
      page ? "&page=" + page : ""
    }${mode ? "&mode=" + mode : ""}${orderby ? "&orderby=" + orderby : ""}${
      order ? "&order=" + order : ""
    }${search ? "&search=" + search : ""}${
      id_client ? "&id_client=" + id_client : ""
    }${exp ? "&export=" + exp : ""}`,
    method: "GET",
    responseType: "blob", // important
  })
    .then(function (response) {
      window.dispatchEvent(loadingDisabled);
      return response.data;
    })
    .catch(function (error) {
      window.dispatchEvent(loadingDisabled);
      return error;
    });

  const href = window.URL.createObjectURL(response);

  const link = document.createElement("a");
  link.href = href;
  link.setAttribute("download", `servizi--${count}.${exp}`);
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};

export const UseExportServices = async (
  {
    mode,
    page,
    orderby,
    order,
    id_client,
    ids,
    search,
    exp,
  }: UseFetchServicesProps,
  count: number
) => {
  const loadingEnabled = new CustomEvent("exp:loading-enabled");
  const loadingDisabled = new CustomEvent("exp:loading-disabled");
  window.dispatchEvent(loadingEnabled);

  const response = await axiosAuth({
    url: `${process.env.API_BASE_URL}/services?per_page=${SERVICES_PER_PAGE}${
      page ? "&page=" + page : ""
    }${mode ? "&mode=" + mode : ""}${orderby ? "&orderby=" + orderby : ""}${
      order ? "&order=" + order : ""
    }${search ? "&search=" + search : ""}${
      id_client ? "&id_client=" + id_client : ""
    }${exp ? "&export=" + exp : ""}${ids?.map((id) => {
      return "&ids%5B%5D=" + id;
    })}`,
    method: "GET",
    responseType: "blob", // important
  })
    .then(function (response) {
      window.dispatchEvent(loadingDisabled);
      return response.data;
    })
    .catch(function (error) {
      window.dispatchEvent(loadingDisabled);
      return error;
    });

  const href = window.URL.createObjectURL(response);

  const link = document.createElement("a");
  link.href = href;
  link.setAttribute("download", `servizi--${count}.${exp}`);
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};
