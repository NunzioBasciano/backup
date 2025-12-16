import { PageHeader, SideBar } from "@/components";
import { FindTitleRoute } from "@/helpers";
import { UseFetchUser, UseSyncTES, UseUploadTES } from "@/hooks";
import { WithChildren } from "@/types";
import { Session } from "next-auth";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useEffectOnce, useUpdateEffect } from "usehooks-ts";

export interface NavMapperProps extends WithChildren {
  session: Session;
  updateSession: (value: any) => void;
}

export const NavMapper = ({
  children,
  session,
  updateSession,
}: NavMapperProps) => {
  const { data: user } = UseFetchUser(
    session?.user.user_data.id,
    session ?? undefined
  );
  const pathname = usePathname();

  const [uploadStatus, setUploadStatus] = useState("0");

  useEffectOnce(() => {
    localStorage.setItem("syncStatus", JSON.stringify(0));
    const syncReady = new CustomEvent("sync:ready");
    window.dispatchEvent(syncReady);
  });

  const {
    uploadTES,
    isSuccess: uploadSuccess,
    isError: uploadError,
    isPending: uploading,
  } = UseUploadTES();

  const {
    syncTES,
    isSuccess: syncSuccess,
    isError: syncError,
    isPending: syncing,
  } = UseSyncTES();

  const startUpload = (e: any) => {
    console.log("startUpload");
    uploadTES(e.detail.file);
  };

  useEffectOnce(() => {
    window.addEventListener("sync", (e: any) => startUpload(e));

    return () => {
      window.removeEventListener("sync", (e: any) => startUpload(e));
    };
  });

  useUpdateEffect(() => {
    if (uploadSuccess) {
      syncTES();
    }
  }, [uploadSuccess]);

  // useEffect(() => {
  //   if (
  //     localStorage.getItem("syncStatus") === "200" ||
  //     localStorage.getItem("syncStatus") === "400"
  //   ) {
  //     localStorage.setItem("syncStatus", JSON.stringify(0));
  //   }
  // }, [pathname]);

  useUpdateEffect(() => {
    if (uploading || syncing) setUploadStatus("100");
    if (uploadError || syncError) setUploadStatus("400");
    if (syncSuccess) setUploadStatus("200");
  }, [uploadSuccess, uploadError, uploading, syncSuccess, syncError, syncing]);

  return (
    <div className="relative">
      <SideBar
        session={session}
        updateSession={updateSession}
        uploadStatus={uploadStatus}
      />
      {!pathname?.includes("viewer") ? (
        <PageHeader title={FindTitleRoute() ?? ""} userData={user}>
          {children}
        </PageHeader>
      ) : (
        children
      )}
    </div>
  );
};
