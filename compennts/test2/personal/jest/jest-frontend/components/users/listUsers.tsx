import { LABELS } from "@/constants";
import { UseFetchCompanies, UseFetchUsers, usePostUserPswSend } from "@/hooks";
import Add from "@/public/svg/add.svg";
import AlternateEmail from "@/public/svg/alternate_email.svg";
import Apartament from "@/public/svg/apartment.svg";
import ArrowRightAlt from "@/public/svg/arrow_right_alt.svg";
import { TailwindProps, UsersProps } from "@/types";
import * as Tabs from "@radix-ui/react-tabs";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { toast } from "react-toastify";
import { useEffectOnce, useUpdateEffect } from "usehooks-ts";
import { ErrorAlert, SuccessAlert, TagLabel, UpdateUsersForm } from "..";

export interface ListUsersProps extends TailwindProps {
  isLoading?: boolean;
}

export const ListUsers = ({ className, isLoading }: ListUsersProps) => {
  const loop = [...Array(2)];

  const { data: users, isFetching, refetch } = UseFetchUsers();

  const { data: companies } = UseFetchCompanies();

  const [value, setValue] = useState("");

  const { data: session, update } = useSession();

  useEffectOnce(() => {
    const handleEvent = () => {
      setValue(LABELS.USERS.new_user);
    };

    window.addEventListener("item:add", handleEvent);

    return () => {
      window.removeEventListener("item:add", handleEvent);
    };
  });

  return session ? (
    <div className={className}>
      <Tabs.Root
        value={value}
        onValueChange={(value) => setValue(value)}
        className="relative flex justify-between min-h-screen-no-header"
      >
        <Tabs.List
          className="px-5 py-10 2xl:p-10"
          style={{ width: "calc(70% - 1px)" }}
        >
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 text-sm">
            {users && !isFetching ? (
              <>
                {users
                  .filter((user) => user.is_active > 0)
                  ?.map((user, key) => (
                    <ListUsersItem key={key} user={user} />
                  ))}

                <Tabs.Trigger
                  value={LABELS.USERS.new_user}
                  className="overflow-hidden group w-full"
                >
                  <div className="flex flex-col items-center justify-center p-10 h-full min-h-[244px] border-[1px] border-dashed border-grey-blue rounded">
                    <span className="block mb-2.5 first-letter:uppercase font-semibold">
                      {LABELS.USERS.new_user}
                    </span>
                    <Add className="w-10 h-10 min-w-[40px] min-h-[40px]" />
                  </div>
                </Tabs.Trigger>
              </>
            ) : (
              loop.map((value, key) => (
                <div
                  key={key}
                  className="w-full h-[244px] bg-grey-blue rounded animate-pulse"
                ></div>
              ))
            )}
          </div>

          {users &&
          !isFetching &&
          users.filter((user) => user.is_active <= 0).length > 0 ? (
            <div className="w-full my-8 border-b-[1px] border-dashed border-grey-blue" />
          ) : null}

          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 text-sm">
            {users &&
              !isFetching &&
              users
                .filter((user) => user.is_active <= 0)
                ?.map((user, key) => <ListUsersItem key={key} user={user} />)}
          </div>
        </Tabs.List>

        <div className="relative min-h-full py-10">
          <div className="h-full border-r-[1px] border-dashed border-grey-blue" />
        </div>

        {users &&
          !isFetching &&
          users.map((user, key) => (
            <Tabs.Content
              key={key}
              value={user.id.toString()}
              className="w-[30%]"
            >
              <div className="relative min-h-full text-sm">
                <div className="sticky top-header-height p-10 h-screen-no-header overflow-y-auto">
                  <UpdateUsersForm
                    user={user}
                    companies={companies}
                    refetchUsers={() => {
                      refetch();
                      setValue("");
                    }}
                    session={session}
                    updateSession={update}
                  />
                </div>
              </div>
            </Tabs.Content>
          ))}
        <Tabs.Content value={LABELS.USERS.new_user} className="w-[30%]">
          <div className="relative min-h-full text-sm">
            <div className="sticky top-header-height p-10 h-screen-no-header overflow-y-auto">
              <UpdateUsersForm
                companies={companies}
                refetchUsers={() => {
                  refetch();
                  setValue("");
                }}
                session={session}
                updateSession={update}
              />
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  ) : null;
};

export interface ListUsersItemProps extends TailwindProps {
  user: UsersProps;
}

export const ListUsersItem = ({ className, user }: ListUsersItemProps) => {
  const { postUserPswSend, isSuccess, isError } = usePostUserPswSend(user.id);

  useUpdateEffect(() => {
    if (isSuccess) {
      toast.success(<SuccessAlert />);
    }
  }, [isSuccess]);

  useUpdateEffect(() => {
    if (isError) {
      toast.error(<ErrorAlert />);
    }
  }, [isError]);

  return (
    <div className="border-[1px] border-grey-blue rounded h-full overflow-hidden flex flex-col">
      <Tabs.Trigger
        value={user.id.toString()}
        className="group w-full h-full"
        // style={{ height: user.is_active <= 0 ? "calc(100% - 29px)" : "100%" }}
      >
        <div
          className={
            `bg-white flex flex-col h-full group-data-[state=active]:bg-grey-blue ` +
            className
          }
        >
          <div className="text-start text-base font-medium px-2.5 py-3 border-b-[1px] border-grey-blue group-data-[state=active]:border-white">
            {user.firstname} {user.lastname}
          </div>
          <div className="flex items-center text-start text-xs text-grey-dark px-2.5 py-2 border-b-[1px] border-grey-blue group-data-[state=active]:border-white">
            <AlternateEmail className="fill-grey-dark min-w-[12px] min-h-[12px] w-[12px] h-[12px] mr-1" />
            <span>{user.email}</span>
          </div>
          <div className="h-full flex flex-col justify-between">
            <div className="p-2.5 text-xs text-grey-dark">
              {user.companies.map((company, key) => (
                <div
                  key={key}
                  className="flex items-center justify-between mb-2"
                >
                  <div className="flex items-center truncate">
                    <Apartament className="fill-grey-dark min-w-[16px] min-h-[16px] w-[16px] h-[16px] mr-1" />
                    <span className="truncate">{company.name}</span>
                  </div>
                  {user.user_type !== 1 && company.level === 1 ? (
                    <TagLabel className="min-w-max uppercase text-3xs group-data-[state=active]:bg-grey-light">
                      {LABELS.INPUTS.admin}
                    </TagLabel>
                  ) : null}
                </div>
              ))}
            </div>
            <div className="p-2.5 text-3xs flex items-start justify-between">
              <TagLabel
                border
                className="uppercase bg-white mr-1"
                tag={user.is_active > 0 ? "bg-green" : "bg-red"}
              >
                {user.is_active > 0
                  ? LABELS.SERVICES.attivo
                  : LABELS.SERVICES.non_attivo}
              </TagLabel>
              {user.user_type === 1 ? (
                <TagLabel
                  border
                  className="uppercase group-data-[state=active]:bg-grey-light"
                >
                  {LABELS.INPUTS.super_admin}
                </TagLabel>
              ) : null}
            </div>
          </div>
        </div>
      </Tabs.Trigger>

      {user.is_active <= 0 ? (
        <button
          className="px-2.5 py-1 w-full border-t-[1px] border-grey-blue bg-grey-light rounded-b"
          onClick={(e) => {
            e.stopPropagation();
            postUserPswSend();
          }}
        >
          <div className="uppercase text-xs text-grey-dark flex items-center ">
            {LABELS.send_validation_mail}
            <ArrowRightAlt className="fill-grey-dark min-w-[12px] min-h-[12px] w-[12px] h-[12px] ml-1" />
          </div>
        </button>
      ) : null}
    </div>
  );
};
