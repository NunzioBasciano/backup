"use client";

import { ListTypeServices } from "@/components";
import { UseGetUserSession, UseIsLoading } from "@/hooks";

export default function TypeServicesPage() {
  const session = UseGetUserSession();
  const isLoading = UseIsLoading();

  return <ListTypeServices session={session.data} isLoading={isLoading} />;
}
