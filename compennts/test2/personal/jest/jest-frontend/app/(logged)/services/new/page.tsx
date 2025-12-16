"use client";

import { UpdateServicesForm } from "@/components";
import { UseGetUserSession } from "@/hooks";

export default function NewServices() {
  const session = UseGetUserSession();

  return (
    <div className="px-5 py-10 2xl:p-10 max-w-[1440px]">
      <UpdateServicesForm session={session.data} />
    </div>
  );
}
