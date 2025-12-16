"use client";

import { UpdateClientsForm } from "@/components";
import { UseFetchClient, UseGetUserSession } from "@/hooks";
import { useRouter } from "next/navigation";
import { useEffectOnce } from "usehooks-ts";

export default function EditClients({
  params,
}: {
  params: { type: string; id: string };
}) {
  const router = useRouter();
  const session = UseGetUserSession();
  const { data: client, isFetching } = UseFetchClient(params.id);

  useEffectOnce(() => {
    const handleEvent = () => {
      router.push(`/master-data/${params.type}/new`);
    };

    window.addEventListener("item:add", handleEvent);

    return () => {
      window.removeEventListener("item:add", handleEvent);
    };
  });

  return (
    <div className="px-5 py-10 2xl:p-10 max-w-[1440px]">
      {client && !isFetching ? (
        <UpdateClientsForm
          session={session.data}
          client={client}
          type={parseInt(params.type)}
        />
      ) : null}
    </div>
  );
}
