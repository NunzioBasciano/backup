"use client";

import { ListCompanies } from "@/components";
import { UseGetUserSession, UseIsLoading } from "@/hooks";

export default function CompaniesPage() {
  const session = UseGetUserSession();
  const isLoading = UseIsLoading();

  return <ListCompanies session={session.data} isLoading={isLoading} />;
}
