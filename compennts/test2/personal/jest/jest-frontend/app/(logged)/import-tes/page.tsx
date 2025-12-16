"use client";

import { PageNotification } from "@/components";
import { DragAndDrop } from "@/components/import";
import { LABELS } from "@/constants";
import { UseFetchUploadInfo } from "@/hooks";
import Autorenew from "@/public/svg/autorenew.svg";
import Check from "@/public/svg/check.svg";
import Error from "@/public/svg/error-icon.svg";
import { useState } from "react";
import { useEffectOnce, useUpdateEffect } from "usehooks-ts";

export default function ImportPage() {
  const [files, setFiles] = useState<any[]>([]);

  const { data: uploadInfo } = UseFetchUploadInfo();
  const [uploadStatus, setUploadStatus] = useState(
    localStorage.getItem("syncStatus")
  );

  useUpdateEffect(() => {
    if (files && files.length > 0) {
      const sync = new CustomEvent("sync", {
        detail: { file: files[0] },
      });
      window.dispatchEvent(sync);
      console.log("UPLOAD");
    }
    console.log("FILE CHANGE");
  }, [files]);

  const syncStatus = () => {
    setUploadStatus(localStorage.getItem("syncStatus"));
  };

  useEffectOnce(() => {
    window.addEventListener("sync:ready", syncStatus);
    window.addEventListener("sync:loading", syncStatus);
    window.addEventListener("sync:success", syncStatus);
    window.addEventListener("sync:error", syncStatus);

    return () => {
      window.removeEventListener("sync:ready", syncStatus);
      window.removeEventListener("sync:loading", syncStatus);
      window.removeEventListener("sync:success", syncStatus);
      window.removeEventListener("sync:error", syncStatus);
    };
  });

  return (
    <div className="px-5 py-10 2xl:p-10 max-w-xl">
      {uploadStatus === "100" ? (
        <PageNotification
          className="mb-4"
          message={LABELS.file_uploading}
          description={LABELS.file_uploading_desc}
          Icon={Autorenew}
          iconSpin
          color="yellow"
        />
      ) : uploadStatus === "400" ? (
        <PageNotification
          className="mb-4"
          message={LABELS.file_error}
          description={LABELS.file_error_desc}
          Icon={Error}
          color="red"
        />
      ) : uploadStatus === "200" ? (
        <PageNotification
          className="mb-4"
          message={LABELS.file_uploaded}
          description={LABELS.file_uploaded_desc}
          Icon={Check}
          color="green"
        />
      ) : (
        <PageNotification
          className="mb-4"
          message={LABELS.file_waiting}
          description={LABELS.file_waiting_desc}
          Icon={Autorenew}
          color="grey-dark"
        />
      )}
      <DragAndDrop
        currentFiles={files}
        setCurrentFiles={setFiles}
        disabled={uploadStatus === "100"}
      />

      {uploadInfo ? (
        <div className="text-sm font-medium text-grey-dark first-letter:uppercase mt-3">
          {LABELS.ultimo_caricamento} {uploadInfo?.last_modified}
        </div>
      ) : null}
    </div>
  );
}
