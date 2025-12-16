import { UseQueryResult } from "@tanstack/react-query";
import NextAuth from "next-auth";
import { UserDataProps, UserProps } from ".";

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */

  interface Session {
    user: UserProps;
  }
}

declare module "next-auth/jwt" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */

  interface JWT {
    success: boolean;
    response: string;
    auth_token: string;
    user_data: UserDataProps;
  }
}
