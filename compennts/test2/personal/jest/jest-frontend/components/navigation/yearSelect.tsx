import { ErrorAlert, SelectItem, YearSuccessAlert } from "@/components";
import { LABELS, USER_META_KEY, startYear } from "@/constants";
import { getUserYearMeta } from "@/helpers";
import { UsePostMetaUser } from "@/hooks";
import CalendarMonth from "@/public/svg/calendar_month.svg";
import KeyboardArrowDown from "@/public/svg/keyboard_arrow_down.svg";
import { TailwindProps, UserMetaProps } from "@/types";
import * as Select from "@radix-ui/react-select";
import { Session } from "next-auth";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";

export interface YearSelectProps extends TailwindProps {
  session: Session;
  meta: UserMetaProps[];
  refetchMeta: () => void;
  updateSession: (newCurrentYear: UserMetaProps) => void;
}

export const YearSelect = ({
  className,
  session,
  meta,
  refetchMeta,
  updateSession,
}: YearSelectProps) => {
  const trigger = useRef<HTMLButtonElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [currentYear, setCurrentYear] = useState<UserMetaProps | null>();
  const [prevYear, setPrevYear] = useState<UserMetaProps | null>();

  const { postMeta, isSuccess, isError } = UsePostMetaUser();

  const loop = [...Array(8)];

  const year = new Date().getFullYear();
  let start = startYear;

  let years: string[] = [];

  while (start <= year + 1) {
    years.unshift((start++).toString());
  }

  const onValueChange = (year: string) => {
    postMeta({
      userID: session.user.user_data.id,
      metaKey: USER_META_KEY.YEAR,
      metaValue: year,
    });
    setPrevYear(currentYear);
    setCurrentYear(currentYear);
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
    if (meta) {
      setCurrentYear(getUserYearMeta(meta));
      const newYear = getUserYearMeta(meta);
      newYear ? updateSession(newYear) : null;
      setIsLoading(false);
    }
  }, [meta]);

  useUpdateEffect(() => {
    if (isSuccess) {
      refetchMeta();
      toast.success(<YearSuccessAlert />);
    }
  }, [isSuccess]);

  useUpdateEffect(() => {
    if (isError) {
      setCurrentYear(prevYear);
      setIsLoading(false);
      toast.error(<ErrorAlert />);
    }
  }, [isError]);

  return currentYear ? (
    <div className={className}>
      <Select.Root
        value={currentYear.meta_value}
        onValueChange={(value) => onValueChange(value)}
      >
        <Select.Trigger
          ref={trigger}
          className={`group w-full inline-flex items-center justify-between rounded text-sm border border-1 border-white p-2 text-black bg-white hover:cursor-pointer font-medium ${
            isLoading ? "opacity-50" : ""
          }`}
          disabled={isLoading}
          aria-label={LABELS.selez_anno}
        >
          <Select.Value asChild>
            <div className="overflow-hidden whitespace-nowrap flex items-center">
              <CalendarMonth className="mr-2 w-[18px] h-[18px] fill-black" />
              <div className="overflow-hidden whitespace-nowrap text-ellipsis">
                <span>{currentYear.meta_value}</span>
              </div>
            </div>
          </Select.Value>
          <Select.Icon className="SelectIcon h-4 pointer-events-none">
            <KeyboardArrowDown className="fill-black w-4 h-4 group-data-[state=open]:rotate-180" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal className="z-30 overflow-auto">
          <Select.Content
            position="popper"
            sideOffset={2}
            className="overflow-hidden bg-white rounded shadow-tooltip p-2.5 max-h-44 w-[--radix-select-trigger-width]"
          >
            <Select.Viewport className="mt-7">
              <Select.Group>
                <Select.Label className="fixed top-0 left-0 w-full text-2xs font-medium text-grey-dark uppercase bg-white z-[1] p-2.5 rounded">
                  {LABELS.selez_anno}
                </Select.Label>
                {years?.map((year: string, key) => (
                  <SelectItem
                    key={key}
                    currentId={parseInt(currentYear.meta_value)}
                    value={year}
                    disabled={currentYear?.meta_value === year}
                  >
                    {year}
                  </SelectItem>
                ))}
              </Select.Group>
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  ) : (
    <div className="bg-white animate-pulse pt-[38px] rounded" />
  );
};
