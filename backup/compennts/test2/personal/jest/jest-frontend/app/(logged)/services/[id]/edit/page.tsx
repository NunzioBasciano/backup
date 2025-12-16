"use client";

import { UpdateServicesForm } from "@/components";
import { UseFetchService, UseGetUserSession } from "@/hooks";
import { useRouter } from "next/navigation";
import { useEffectOnce } from "usehooks-ts";

export default function EditServices({ params }: { params: { id: string } }) {
  const router = useRouter();
  const session = UseGetUserSession();
  const { data: service, isFetching } = UseFetchService(params.id);

  useEffectOnce(() => {
    const handleEvent = () => {
      router.push("/services/new");
    };

    window.addEventListener("item:add", handleEvent);

    return () => {
      window.removeEventListener("item:add", handleEvent);
    };
  });

  return (
    <div className="px-5 py-10 2xl:p-10 max-w-[1440px]">
      {service && !isFetching ? (
        <UpdateServicesForm session={session.data} service={service} />
      ) : null}
    </div>
  );
}
