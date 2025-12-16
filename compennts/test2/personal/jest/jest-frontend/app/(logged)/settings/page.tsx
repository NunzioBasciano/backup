"use client";
import {
  FontSizeForm,
  ResetPasswordForm,
  ResetUserDataForm,
} from "@/components";
import { LABELS } from "@/constants";
import { UseFetchMetaUser, UseFetchUser, UseGetUserSession } from "@/hooks";
import Accessibility from "@/public/svg/accessibility.svg";
import Database from "@/public/svg/database.svg";
import Face_5 from "@/public/svg/face_5.svg";

export default function SettingsPage() {
  const session = UseGetUserSession();
  const { data: user, refetch } = UseFetchUser(session.data?.user.user_data.id);
  const { data: meta, refetch: refetchMeta } = UseFetchMetaUser(user?.id);

  return user && meta ? (
    <div className="px-5 py-10 2xl:p-10 lg:max-w-[50%]">
      <div className="mb-12">
        <div className="p-2.5 border-b-[1px] border-grey-blue w-full flex items-center mb-5">
          <Face_5 className="w-4 h-4 fill-black mr-1" />
          <h3 className="text-xs font-medium first-letter:uppercase">
            {LABELS.dati_utente}
          </h3>
        </div>
        <div className="px-2.5">
          <ResetUserDataForm user={user} refetchUser={refetch} />
        </div>
      </div>

      <div className="mb-12">
        <div className="p-2.5 border-b-[1px] border-grey-blue w-full flex items-center mb-5">
          <Database className="w-4 h-4 fill-black mr-1" />
          <h3 className="text-xs font-medium first-letter:uppercase">
            {LABELS.dati_accesso}
          </h3>
        </div>
        <div className="px-2.5">
          <ResetPasswordForm user={user} />
        </div>
      </div>

      <div className="mb-12">
        <div className="p-2.5 border-b-[1px] border-grey-blue w-full flex items-center mb-5">
          <Accessibility className="w-4 h-4 fill-black mr-1" />
          <h3 className="text-xs font-medium first-letter:uppercase">
            {LABELS.accessibilita}
          </h3>
        </div>
        <div className="px-2.5">
          <FontSizeForm
            user={user}
            metadata={meta}
            refetchMetadata={refetchMeta}
          />
        </div>
      </div>
    </div>
  ) : null;
}
