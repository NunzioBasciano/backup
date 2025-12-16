"use client";

import { InvoicesListing } from "@/components";
import {
  UseFetchMetaUser,
  UseFetchUser,
  UseGetUserSession,
  UseIsLoading,
} from "@/hooks";
import { useRouter } from "next/navigation";
import { useEffectOnce } from "usehooks-ts";

export default function InvoicesPage() {
  const router = useRouter();
  const session = UseGetUserSession();
  const isLoading = UseIsLoading();
  const { data: user } = UseFetchUser(session.data?.user.user_data.id);
  const { data: meta, refetch: refetchMeta } = UseFetchMetaUser(
    session.data?.user.user_data.id
  );

  useEffectOnce(() => {
    const handleEvent = () => {
      router.push("/invoices/new");
    };

    window.addEventListener("item:add", handleEvent);

    return () => {
      window.removeEventListener("item:add", handleEvent);
    };
  });

  return user && meta ? (
    <div className="px-5 py-10 2xl:p-10">
      <InvoicesListing
        session={session.data}
        userData={user}
        userMeta={meta}
        isLoading={isLoading}
      />
    </div>
  ) : null;
}
