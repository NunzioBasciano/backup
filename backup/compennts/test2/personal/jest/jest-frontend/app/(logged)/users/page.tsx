"use client";

import { ListUsers } from "@/components";
import { UseIsLoading } from "@/hooks";

export default function UsersPage() {
  const isLoading = UseIsLoading();

  return <ListUsers isLoading={isLoading} />;
}
