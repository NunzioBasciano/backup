"use client";

import { UpdateInvoicesForm } from "@/components";
import { UseGetUserSession } from "@/hooks";

export default function NewInvoice() {
  const session = UseGetUserSession();

  return (
    <div className="px-5 py-10 2xl:p-10 max-w-[1440px]">
      <UpdateInvoicesForm session={session.data} />
    </div>
  );
}
