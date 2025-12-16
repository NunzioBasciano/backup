import NextAuth from "next-auth"

declare module "next-auth" {
  interface User {
    auth_token?: string
  }

  interface Session {
    user: User
  }
}