import { NextRequestWithAuth, withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { getUserCompanyMeta } from "./helpers";

export default withAuth(
  async function middleware(request: NextRequestWithAuth, event) {
    const company = getUserCompanyMeta(
      request.nextauth.token?.user_data.user_companies,
      request.nextauth.token?.user_data.user_meta
    );

    if (
      request.nextUrl.pathname.startsWith("/companies") &&
      request.nextauth.token?.user_data.user_type &&
      request.nextauth.token?.user_data.user_type > 1
    ) {
      return NextResponse.rewrite(new URL("/login", request.url));
    }
    if (
      request.nextUrl.pathname.startsWith("/users") &&
      request.nextauth.token?.user_data.user_type &&
      request.nextauth.token?.user_data.user_type > 1
    ) {
      return NextResponse.rewrite(new URL("/login", request.url));
    }
    if (
      request.nextUrl.pathname.startsWith("/management-control") &&
      company?.level &&
      company?.level > 1
    ) {
      return NextResponse.rewrite(new URL("/login", request.url));
    }
    if (
      request.nextUrl.pathname.startsWith("/type-services") &&
      company?.level &&
      company?.level > 1
    ) {
      return NextResponse.rewrite(new URL("/login", request.url));
    }
    if (
      request.nextUrl.pathname.startsWith("/import-tes") &&
      company?.level &&
      company?.level > 1
    ) {
      return NextResponse.rewrite(new URL("/login", request.url));
    }
    if (
      request.nextUrl.pathname.startsWith("/services") &&
      company?.level &&
      company?.level > 2
    ) {
      return NextResponse.rewrite(new URL("/login", request.url));
    }
    if (
      request.nextUrl.pathname.startsWith("/invoices") &&
      company?.level &&
      company?.level > 2
    ) {
      return NextResponse.rewrite(new URL("/login", request.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: ["/((?!setPassword|forgotPassword|.*\\.|public\\/).*)"],
};
