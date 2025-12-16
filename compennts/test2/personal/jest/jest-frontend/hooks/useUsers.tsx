"use client";

import { QUERY_KEYS } from "@/constants";
import axiosAuth from "@/lib/axiosAuth";
import {
  DashboardDataFetchProps,
  UserCompanyProps,
  UserFetchProps,
  UserMetaFetchProps,
  UserNotificationFetchProps,
  UsersFetchProps,
} from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { Session } from "next-auth";
import { useEffect } from "react";

export const UseFetchMetaUser = (userID?: number) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<UserMetaFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.USER_META,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/users/${userID}/meta`
      );
    },
  });
  if (error) {
    console.log(QUERY_KEYS.USER_META, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export interface UsePostMetaUserProps {
  userID: number;
  metaKey: string;
  metaValue: string;
}

export const UsePostMetaUser = () => {
  const {
    mutate: postMeta,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async ({
      userID,
      metaKey,
      metaValue,
    }: UsePostMetaUserProps) => {
      return await axiosAuth.post(
        `${process.env.API_BASE_URL}/users/${userID}/meta`,
        { meta_key: metaKey, meta_value: metaValue }
      );
    },
  });
  if (error) console.log("POST META USER", error);
  return { postMeta, isSuccess, isError };
};

export const UseGetUserSession = () => {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: QUERY_KEYS.SESSION,
    queryFn: () => {
      return queryClient.getQueryData<Session>(QUERY_KEYS.SESSION);
    },
    enabled: false,
  });
};

export const UseFetchUsers = () => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<UsersFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.USERS,
    queryFn: async () => {
      return await axiosAuth.get(`${process.env.API_BASE_URL}/users`);
    },
  });
  if (error) {
    console.log(QUERY_KEYS.USERS, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseFetchUser = (userId?: number, session?: Session) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<UserFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.USER,
    queryFn: async () => {
      return await axiosAuth.get(`${process.env.API_BASE_URL}/users/${userId}`);
    },
  });

  if (error) {
    console.log(QUERY_KEYS.USER, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export interface useUpdateUsersProps {
  name?: string;
  email?: string;
  firstname?: string;
  lastname?: string;
  user_type?: number;
  password?: string;
  companies?: UserCompanyProps[];
}

export const useUpdateUsers = (mode: "settings" | "edit", userId?: number) => {
  const {
    mutate: updateUsers,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: useUpdateUsersProps) => {
      return await axiosAuth.patch(
        `${process.env.API_BASE_URL}/users/${userId}?mode=${mode}`,
        {
          name: props.name,
          email: props.email,
          firstname: props.firstname,
          lastname: props.lastname,
          user_type: props.user_type,
          password: props.password,
          companies: props.companies?.map((user) => {
            return {
              id: user.id,
              level: user.level,
            };
          }),
        }
      );
    },
  });
  if (error) console.log("UPDATE USERS", error);
  return { updateUsers, isSuccess, isError };
};

export const usePostUsers = () => {
  const {
    mutate: postUsers,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: useUpdateUsersProps) => {
      return await axiosAuth.post(`${process.env.API_BASE_URL}/users`, {
        name: props.firstname,
        email: props.email,
        firstname: props.firstname,
        lastname: props.lastname,
        user_type: props.user_type,
        companies: props.companies?.map((user) => {
          return {
            id: user.id,
            level: user.level,
          };
        }),
      });
    },
  });
  if (error) console.log("POST USERS", error);
  return { postUsers, isSuccess, isError };
};

export const UseDeleteUser = (userId?: number) => {
  const {
    mutate: deleteUser,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async () => {
      return await axiosAuth.delete(
        `${process.env.API_BASE_URL}/users/${userId}`
      );
    },
  });

  if (error) console.log("DELETE USER", error);

  return { deleteUser, isSuccess, isError };
};

export const usePostUserPswSend = (userId: number) => {
  const {
    mutate: postUserPswSend,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async () => {
      return await axiosAuth.post(
        `${process.env.API_BASE_URL}/users/password/send/${userId}`
      );
    },
  });
  if (error) console.log("USERS PSW SEND", error);
  return { postUserPswSend, isSuccess, isError };
};

export interface usePostUserPswSetProps {
  key: string;
  password: string;
  retypepassword: string;
}

export const usePostUserPswSet = () => {
  const {
    mutate: postUserPswSet,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: usePostUserPswSetProps) => {
      return await axiosAuth.post(
        `${process.env.API_BASE_URL}/users/password/set`,
        {
          key: props.key,
          password: props.password,
          retypepassword: props.retypepassword,
        }
      );
    },
  });
  if (error) console.log("USERS PSW SET", error);
  return { postUserPswSet, isSuccess, isError, error: error as any };
};

export const usePostUserPswForgot = () => {
  const {
    mutate: postUserPswForgot,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: async (props: { email: string }) => {
      return await axiosAuth.post(
        `${process.env.API_BASE_URL}/users/password/forgot`,
        {
          email: props.email,
        }
      );
    },
  });
  if (error) console.log("USERS PSW FORGOT", error);
  return { postUserPswForgot, isSuccess, isError };
};

export const UseFetchUserAllNotifications = (session: Session) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<UserNotificationFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.USER_ALL_NOTIFY,
    queryFn: async () => {
      return await axiosAuth.get(`${process.env.API_BASE_URL}/notifications`);
    },
  });

  if (error) {
    console.log(QUERY_KEYS.USER_ALL_NOTIFY, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseFetchUserNotifications = (mode: string, session?: Session) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<UserNotificationFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.USER_NOTIFY,
    queryFn: async () => {
      return await axiosAuth.get(
        `${process.env.API_BASE_URL}/notifications/${mode}`
      );
    },
  });

  if (error) {
    console.log(QUERY_KEYS.USER_NOTIFY, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, mode, refetch]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};

export const UseFetchDashboardData = (session?: Session) => {
  const { data, isLoading, isFetching, refetch, error } = useQuery<
    AxiosResponse<DashboardDataFetchProps, Error>
  >({
    queryKey: QUERY_KEYS.DASHBOARD,
    queryFn: async () => {
      return await axiosAuth.get(`${process.env.API_BASE_URL}/dashboard`);
    },
  });

  if (error) {
    console.log(QUERY_KEYS.DASHBOARD, error);
    if ((error as any).response.status !== 401) throw new Error();
  }

  useEffect(() => {
    refetch();
  }, [session, refetch]);

  return { data: data?.data.response, isLoading, isFetching, refetch };
};
