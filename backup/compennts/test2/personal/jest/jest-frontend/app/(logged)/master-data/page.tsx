"use client";

import { ClientsListing } from "@/components";
import {
  UseFetchMetaUser,
  UseFetchUser,
  UseGetUserSession,
  UseIsLoading,
} from "@/hooks";

export default function MasterDataPage() {
  const session = UseGetUserSession();
  const isLoading = UseIsLoading();
  const { data: user } = UseFetchUser(session.data?.user.user_data.id);
  const { data: meta, refetch: refetchMeta } = UseFetchMetaUser(
    session.data?.user.user_data.id
  );

  return user && meta ? (
    <div className="px-5 py-10 2xl:p-10">
      <ClientsListing
        session={session.data}
        userData={user}
        userMeta={meta}
        isLoading={isLoading}
      />
    </div>
  ) : null;
}
