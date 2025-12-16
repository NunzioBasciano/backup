"use client";

import { Button, ErrorAlert, SuccessAlert } from "@/components";
import { LABELS } from "@/constants";
import { useUpdateUsers } from "@/hooks";
import { TailwindProps, UsersProps } from "@/types";
import * as Form from "@radix-ui/react-form";
import { useState } from "react";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";

export interface ResetUserDataFormProps extends TailwindProps {
  user: UsersProps;
  refetchUser: () => void;
}

export const ResetUserDataForm = ({
  user,
  refetchUser,
}: ResetUserDataFormProps) => {
  const [firstname, setFirstname] = useState(user.firstname);
  const [lastname, setLastname] = useState(user.lastname);
  const [loading, setLoading] = useState(false);

  const { updateUsers, isSuccess, isError } = useUpdateUsers("edit", user?.id);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateUsers({
      name: user.name,
      email: user.email,
      firstname: firstname,
      lastname: lastname,
      user_type: user.user_type,
      companies: user.companies,
    });
  };

  useUpdateEffect(() => {
    if (isSuccess) {
      setLoading(false);
      toast.success(<SuccessAlert />);
      refetchUser();
    }
  }, [isSuccess]);

  useUpdateEffect(() => {
    if (isError) {
      setLoading(false);
      toast.error(<ErrorAlert />);
    }
  }, [isError]);

  return (
    <div className="relative">
      <Form.Root className="FormRoot w-full" onSubmit={onSubmit}>
        <div className="w-full flex items-center space-x-4 mb-5">
          <Form.Field className="FormField relative w-full" name="email">
            <div className="flex items-center justify-between mb-1.5">
              <Form.Label className="text-2xs text-grey-dark uppercase">
                {LABELS.INPUTS.nome}
              </Form.Label>
            </div>
            <Form.Control asChild>
              <input
                className="w-full border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm truncate data-[invalid]:border-red"
                type="text"
                value={firstname}
                onChange={(e) => {
                  setFirstname(e.target.value);
                }}
                required
              />
            </Form.Control>
          </Form.Field>
          <Form.Field className="FormField relative w-full" name="password">
            <div className="flex items-center justify-between mb-1.5">
              <Form.Label className="text-2xs text-grey-dark uppercase">
                {LABELS.INPUTS.cognome}
              </Form.Label>
            </div>
            <Form.Control asChild>
              <input
                className="w-full border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm truncate data-[invalid]:border-red"
                type="text"
                value={lastname}
                onChange={(e) => {
                  setLastname(e.target.value);
                }}
                required
              />
            </Form.Control>
          </Form.Field>
        </div>
        <Form.Submit asChild>
          <Button type="submit" isLoading={loading} disabled={loading}>
            <span>{LABELS.salva}</span>
          </Button>
        </Form.Submit>
      </Form.Root>
    </div>
  );
};
