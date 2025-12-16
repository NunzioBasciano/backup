"use client";

import { UpdateClientsForm } from "@/components";
import { UseGetUserSession } from "@/hooks";

export default function NewClients({ params }: { params: { type: string } }) {
  const session = UseGetUserSession();

  return (
    <div className="px-5 py-10 2xl:p-10 max-w-[1440px]">
      <UpdateClientsForm session={session.data} type={parseInt(params.type)} />
    </div>
  );
}
