import { SelectItem } from "@/components";
import { LABELS, USER_META_KEY } from "@/constants";
import { getUserCompanyById, getUserCompanyMeta } from "@/helpers";
import { UsePostMetaUser } from "@/hooks";
import Apartament from "@/public/svg/apartment.svg";
import KeyboardArrowDown from "@/public/svg/keyboard_arrow_down.svg";
import {
  TailwindProps,
  UserCompanyProps,
  UserMetaProps,
  UsersProps,
} from "@/types";
import * as Select from "@radix-ui/react-select";
import { Session } from "next-auth";
import { useEffect, useRef, useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

export interface CompanySelectProps extends TailwindProps {
  session: Session;
  meta: UserMetaProps[];
  refetchMeta: () => void;
  user: UsersProps;
  updateSession: (companyId: number) => void;
}

export const CompanySelect = ({
  className,
  session,
  meta,
  refetchMeta,
  user,
  updateSession,
}: CompanySelectProps) => {
  const trigger = useRef<HTMLButtonElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [currentCompany, setCurrentCompany] = useState<UserCompanyProps>();
  const [prevCompany, setPrevCompany] = useState<UserCompanyProps>();

  const { postMeta, isSuccess, isError } = UsePostMetaUser();

  const onValueChange = (companyId: string) => {
    postMeta({
      userID: session.user.user_data.id,
      metaKey: USER_META_KEY.COMPANY,
      metaValue: companyId,
    });
    setPrevCompany(currentCompany);
    setCurrentCompany(
      getUserCompanyById(parseInt(companyId), user?.companies ?? [])
    );
    setIsLoading(true);
  };

  useEffect(() => {
    if (isLoading) {
      const sessionEventLoading = new CustomEvent("session:loading");
      window.dispatchEvent(sessionEventLoading);
    } else {
      setTimeout(() => {
        const sessionEventReasy = new CustomEvent("session:ready");
        window.dispatchEvent(sessionEventReasy);
      }, 500);
    }
  }, [isLoading]);

  useEffect(() => {
    if (meta && user) {
      setCurrentCompany(getUserCompanyMeta(user.companies, meta));
      const newCompany = getUserCompanyMeta(user.companies, meta);
      newCompany && newCompany.id ? updateSession(newCompany.id) : null;
      setIsLoading(false);
    }
  }, [meta, user]);

  useUpdateEffect(() => {
    if (isSuccess) {
      refetchMeta();
    }
  }, [isSuccess]);

  useUpdateEffect(() => {
    if (isError) {
      setCurrentCompany(prevCompany);
      setIsLoading(false);
    }
  }, [isError]);

  return currentCompany && user ? (
    <div className={className}>
      <Select.Root
        value={currentCompany.name}
        onValueChange={(value) => onValueChange(value)}
        // open
      >
        <Select.Trigger
          ref={trigger}
          className={`group w-full inline-flex items-center justify-between rounded text-sm border border-1 border-blue px-2 py-3 text-white bg-blue hover:cursor-pointer font-medium ${
            isLoading ? "opacity-50" : ""
          }`}
          disabled={isLoading}
          aria-label={LABELS.COMPANIES.selez_azienda}
        >
          <Select.Value asChild>
            <div className="overflow-hidden whitespace-nowrap flex items-center">
              <Apartament className="fill-white min-w-[18px] min-h-[18px] w-[18px] h-[18px]" />
              <div className="overflow-hidden whitespace-nowrap text-ellipsis ml-2">
                <span>{currentCompany?.name}</span>
              </div>
            </div>
          </Select.Value>
          <Select.Icon className="SelectIcon h-4 pointer-events-none">
            <KeyboardArrowDown className="fill-white w-4 h-4 group-data-[state=open]:rotate-180" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal className="z-30">
          <Select.Content
            position="popper"
            sideOffset={2}
            className="overflow-hidden bg-white rounded shadow-tooltip p-2.5 w-[--radix-select-trigger-width]"
          >
            <Select.Viewport>
              <Select.Group>
                <Select.Label className="text-2xs font-medium text-grey-dark uppercase mb-2.5">
                  {LABELS.COMPANIES.selez_azienda}
                </Select.Label>
                {user.companies.map((userCompany: UserCompanyProps, key) => (
                  <SelectItem
                    key={key}
                    currentId={currentCompany.id}
                    value={userCompany.id?.toString() ?? ""}
                    disabled={currentCompany?.id === userCompany.id}
                  >
                    {userCompany.name}
                  </SelectItem>
                ))}
              </Select.Group>
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  ) : (
    <div className="bg-blue animate-pulse pt-[46px] rounded mb-[2px]" />
  );
};
