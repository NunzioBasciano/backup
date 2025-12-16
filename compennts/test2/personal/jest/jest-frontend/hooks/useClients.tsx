"use client";

import { CLIENTS_PER_PAGE, QUERY_KEYS } from "@/constants";
import axiosAuth from "@/lib/axiosAuth";
import {
  ClientCitiesDistinctFetchProps,
  ClientCitiesFetchProps,
  ClientJobsFetchProps,
  ClientMestieriFetchProps,
  ClientsFetchProps,
  ClientsListFetchProps,
  UploadInfoFetchProps,
} from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import { Session } from "next-auth";
import { useEffect } from "react";
import { useEffectOnce, useUpdateEffect } from "usehooks-ts";

export interface useFetchClientProps {
  page: number;
  orderby?: string; // 'ragione_sociale' | 'indirizzo_legale' | ''
  order?: string; //'ASC' | 'DESC'
  type?: number;
  search?: string;
  mestiere?: string; // TEMPORARY
  macro_job?: number;
  micro_job?: number;
  city?: string;
  labels?: (string | undefined)[];
  tags?: number[];
  ids?: number[];
  exp?: string;
  session?: Session;
}

const getQueryKeyClient = (type?: number) => {
  switch (type) {
    case 1:
      return QUERY_KEYS.CLIENTS_COMPANIES;
    case 2:
      return QUERY_KEYS.CLIENTS_CONSULTANTS;
    case 3:
      return QUERY_KEYS.CLIENTS_PERSONS;
    default:
      return QUERY_KEYS.CLIENTS_COMPANIES;
  }
};

export const UseFetchClients = ({
  page,
  orderby,
  order,
  type,
  search,
  mestiere,
  macro_job,
  micro_job,
  city,
  tags,
  labels,
  session,
}: useFetchClientProps) => {
  const job = macro_job
    ? "&job=" + macro_job + (micro_job ? "," + micro_job : "")
    : micro_job
    ? "&job=0," + micro_job
    : "";
  let labelsStrg = "";
  labels?.map((label) => {
    label
      ? (labelsStrg = labelsStrg + (labelsStrg.length <= 0 ? "" : ",") + label)
      : null;
  });
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ClientsListFetchProps, Error>
  >({
    queryKey: getQueryKeyClient(type).concat(search),
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/clients?per_page=${CLIENTS_PER_PAGE}${
          page ? "&page=" + page : ""
        }${orderby ? "&orderby=" + orderby : ""}${
          order ? "&order=" + order : ""
        }${type ? "&type=" + type : ""}${search ? "&search=" + search : ""}${
          city ? "&city=" + city : ""
        }${job}${labelsStrg ? "&labels=" + labelsStrg : ""}${
          mestiere ? "&mestiere=" + mestiere : ""
        }`
      );
    },
  });

  if (error) {
    console.log(getQueryKeyClient(type).concat(search), error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [
    page,
    orderby,
    order,
    type,
    search,
    mestiere,
    micro_job,
    macro_job,
    city,
    labels,
    refetch,
  ]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseFetchClient = (clientId: string) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ClientsFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.CLIENT,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/clients/${clientId}`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.CLIENT, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response[0], isLoading, isFetching, refetch };
};

// fetch client with error disabled
export const UseFetchClientDialog = (clientId: string) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ClientsFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.CLIENT,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/clients/${clientId}`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.CLIENT, error);
    // if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response[0], isLoading, isFetching, refetch };
};

export interface UseUpdateClientsProps {
  ragione_sociale?: string;
  descrizione_attivita?: string;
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
  natura_giuridica?: number;
  telefono?: string;
  mobile?: string;
  codice_ateco?: string;
  job_id?: number;
  email?: string;
  sito_web?: string;
  pec?: string;
  collaboratore?: number;
  socio_cna?: number;
  type_client?: number;
  erogatore?: number;
  procacciatore?: number;
  company_vat?: string;
  company_rag_soc?: string;
  artigiano?: number;
  id_paese?: string;
  codice_destinatario?: string;
  contatto_iniziale?: string;
  dimesso?: number;
  diretto?: number;
}

export const UseUpdateClients = (clientsId?: number) => {
  const {
    mutate: updateClients,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: UseUpdateClientsProps) => {
      return await axiosAuth.patch(
        `${process.env.API_BASE_URL}/clients/${clientsId}`,
        {
          ragione_sociale: props.ragione_sociale?.toUpperCase(),
          descrizione_attivita: props.descrizione_attivita,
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
          natura_giuridica: props.natura_giuridica,
          telefono: props.telefono,
          mobile: props.mobile,
          codice_ateco: props.codice_ateco,
          job_id: props.job_id,
          email: props.email,
          sito_web: props.sito_web,
          pec: props.pec,
          collaboratore: props.collaboratore,
          socio_cna: props.socio_cna,
          type_client: props.type_client,
          erogatore: props.erogatore,
          procacciatore: props.procacciatore,
          company_vat: props.company_vat,
          company_rag_soc: props.company_rag_soc,
          artigiano: props.artigiano,
          id_paese: props.id_paese,
          codice_destinatario: props.codice_destinatario,
          contatto_iniziale: props.contatto_iniziale,
          dimesso: props.dimesso,
          diretto: props.diretto,
        }
      );
    },
  });

  if (error) console.log("UPDATE CLIENT", error);

  return { updateClients, isSuccess, isError };
};

export const UsePostClients = () => {
  const {
    mutate: postClients,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: UseUpdateClientsProps) => {
      return await axiosAuth.post(`${process.env.API_BASE_URL}/clients`, {
        ragione_sociale: props.ragione_sociale?.toUpperCase(),
        descrizione_attivita: props.descrizione_attivita,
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
        natura_giuridica: props.natura_giuridica,
        telefono: props.telefono,
        mobile: props.mobile,
        codice_ateco: props.codice_ateco,
        job_id: props.job_id,
        email: props.email,
        sito_web: props.sito_web,
        pec: props.pec,
        collaboratore: props.collaboratore,
        socio_cna: props.socio_cna,
        type_client: props.type_client,
        erogatore: props.erogatore,
        procacciatore: props.procacciatore,
        company_vat: props.company_vat,
        company_rag_soc: props.company_rag_soc,
        artigiano: props.artigiano,
        id_paese: props.id_paese,
        codice_destinatario: props.codice_destinatario,
      });
    },
  });

  if (error) console.log("POST CLIENT", error);

  return { postClients, isSuccess, isError };
};

export const UseDeleteClient = () => {
  const {
    mutate: deleteClient,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (clientId?: number) => {
      return await axiosAuth.delete(
        `${process.env.API_BASE_URL}/clients/${clientId}`
      );
    },
  });

  if (error) console.log("DELETE CLIENT", error);

  return { deleteClient, isSuccess, isError };
};

export const UseFetchClientJobs = () => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ClientJobsFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.CLIENTS_JOBS,
    queryFn: async () => {
      return await axiosAuth.get(`${process.env.API_BASE_URL}/clients/jobs`);
    },
  });

  if (error) {
    console.log(QUERY_KEYS.CLIENTS_JOBS, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseFetchClientCities = (search?: string, distinct?: boolean) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ClientCitiesFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.CLIENTS_CITIES,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/archive/cities?search=${
          search && search.length >= 3 ? search : ""
        }${distinct ? "&distinct" : ""}`
      );
    },
  });

  useEffect(() => {
    refetch();
  }, [search, refetch]);

  if (error) {
    console.log(QUERY_KEYS.CLIENTS_CITIES, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return {
    data: data?.data.response,
    isLoading,
    isFetching,
    refetch,
  };
};

export const UseFetchClientCitiesDistinct = (
  search?: string,
  distinct?: boolean
) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ClientCitiesDistinctFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.CLIENTS_CITIES,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/archive/cities?search=${
          search && search.length >= 3 ? search : ""
        }${distinct ? "&distinct" : ""}`
      );
    },
  });

  useEffect(() => {
    refetch();
  }, [search, refetch]);

  if (error) {
    console.log(QUERY_KEYS.CLIENTS_CITIES, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return {
    data: data?.data.response,
    isLoading,
    isFetching,
    refetch,
  };
};

export const UseFetchMestieri = () => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<ClientMestieriFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.CLIENTS_MESTIERI,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/clients/mestieri`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.CLIENTS_MESTIERI, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseExportAllClients = async (
  {
    page,
    orderby,
    order,
    type,
    search,
    macro_job,
    micro_job,
    city,
    tags,
    labels,
    exp,
    session,
  }: useFetchClientProps,
  count: number
) => {
  const job = macro_job
    ? "&job=" + macro_job + (micro_job ? "," + micro_job : "")
    : micro_job
    ? "&job=0," + micro_job
    : "";
  let labelsStrg = "";
  labels?.map((label) => {
    label
      ? (labelsStrg = labelsStrg + (labelsStrg.length <= 0 ? "" : ",") + label)
      : null;
  });

  const loadingEnabled = new CustomEvent("exp:loading-enabled");
  const loadingDisabled = new CustomEvent("exp:loading-disabled");
  window.dispatchEvent(loadingEnabled);

  const response = await axiosAuth({
    url: `${process.env.API_BASE_URL}/clients?per_page=${CLIENTS_PER_PAGE}${
      page ? "&page=" + page : ""
    }${orderby ? "&orderby=" + orderby : ""}${order ? "&order=" + order : ""}${
      type ? "&type=" + type : ""
    }${search ? "&search=" + search : ""}${city ? "&city=" + city : ""}${job}${
      labelsStrg ? "&labels=" + labelsStrg : ""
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
  link.setAttribute("download", `anagrafica--${count}.${exp}`);
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};

export const UseExportClients = async (
  {
    page,
    orderby,
    order,
    type,
    search,
    macro_job,
    micro_job,
    city,
    tags,
    labels,
    ids,
    exp,
    session,
  }: useFetchClientProps,
  count: number
) => {
  const job = macro_job
    ? "&job=" + macro_job + (micro_job ? "," + micro_job : "")
    : micro_job
    ? "&job=0," + micro_job
    : "";
  let labelsStrg = "";
  labels?.map((label) => {
    label
      ? (labelsStrg = labelsStrg + (labelsStrg.length <= 0 ? "" : ",") + label)
      : null;
  });

  const loadingEnabled = new CustomEvent("exp:loading-enabled");
  const loadingDisabled = new CustomEvent("exp:loading-disabled");
  window.dispatchEvent(loadingEnabled);

  const response = await axiosAuth({
    url: `${process.env.API_BASE_URL}/clients?per_page=${CLIENTS_PER_PAGE}${
      page ? "&page=" + page : ""
    }${orderby ? "&orderby=" + orderby : ""}${order ? "&order=" + order : ""}${
      type ? "&type=" + type : ""
    }${search ? "&search=" + search : ""}${city ? "&city=" + city : ""}${job}${
      labelsStrg ? "&labels=" + labelsStrg : ""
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
  link.setAttribute("download", `anagrafica--${count}.${exp}`);
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(href);
};

export const UseUploadTES = () => {
  const {
    mutate: uploadTES,
    data,
    isPending,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (file: File) => {
      let formData = new FormData();
      formData.append("file", file);

      return await axiosAuth({
        url: `${process.env.API_BASE_URL}/clients/upload`,
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
        method: "POST",
      });
    },
    onError: (error: Error) => console.log("Upload TES error: ", error),
  });

  useEffectOnce(() => {
    if (!localStorage.getItem("syncStatus")) {
      localStorage.setItem("syncStatus", JSON.stringify(0));
      const syncReady = new CustomEvent("sync:ready");
      window.dispatchEvent(syncReady);
    }
  });

  useUpdateEffect(() => {
    if (isPending) {
      localStorage.setItem("syncStatus", JSON.stringify(100));
      const syncLoading = new CustomEvent("sync:loading");
      window.dispatchEvent(syncLoading);
    }
    if (isError) {
      localStorage.setItem("syncStatus", JSON.stringify(400));
      const syncError = new CustomEvent("sync:error");
      window.dispatchEvent(syncError);
    }
  }, [isPending, isError]);

  return {
    uploadTES,
    isSuccess,
    isError,
    isPending,
    error: error as AxiosError,
  };
};

export const UseSyncTES = () => {
  const {
    mutate: syncTES,
    data,
    isPending,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async () => {
      return await axiosAuth({
        url: `${process.env.API_BASE_URL}/clients/upload/sync`,
        method: "POST",
      });
    },
    onError: (error: Error) => console.log("Sync TES error: ", error),
  });

  useEffectOnce(() => {
    if (!localStorage.getItem("syncStatus")) {
      localStorage.setItem("syncStatus", JSON.stringify(0));
      const syncReady = new CustomEvent("sync:ready");
      window.dispatchEvent(syncReady);
    }
  });

  useUpdateEffect(() => {
    if (isPending) {
      localStorage.setItem("syncStatus", JSON.stringify(100));
      const syncLoading = new CustomEvent("sync:loading");
      window.dispatchEvent(syncLoading);
    }
    if (isSuccess) {
      localStorage.setItem("syncStatus", JSON.stringify(200));
      const syncSuccess = new CustomEvent("sync:success");
      window.dispatchEvent(syncSuccess);
    }
    if (isError) {
      localStorage.setItem("syncStatus", JSON.stringify(400));
      const syncError = new CustomEvent("sync:error");
      window.dispatchEvent(syncError);
    }
  }, [isPending, isError]);

  return {
    syncTES,
    isSuccess,
    isError,
    isPending,
    error: error as AxiosError,
  };
};

export const UseFetchUploadInfo = () => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<UploadInfoFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.UPLOAD_INFO,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/clients/upload/info`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.UPLOAD_INFO, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isLoading, isFetching, refetch };
};
