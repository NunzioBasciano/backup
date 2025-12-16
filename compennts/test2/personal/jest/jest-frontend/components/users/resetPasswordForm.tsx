"use client";

import { Button, ErrorAlert, SuccessAlert } from "@/components";
import { LABELS } from "@/constants";
import { useUpdateUsers } from "@/hooks";
import { TailwindProps, UsersProps } from "@/types";
import * as Form from "@radix-ui/react-form";
import { useState } from "react";
import PasswordStrengthBar from "react-password-strength-bar";
import { toast } from "react-toastify";
import { useUpdateEffect } from "usehooks-ts";

export interface ResetPasswordFormProps extends TailwindProps {
  user: UsersProps;
}

export const ResetPasswordForm = ({ user }: ResetPasswordFormProps) => {
  const [password, setPassword] = useState("");
  const [repeatpassword, setRepeatpassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);

  const { updateUsers, isSuccess, isError } = useUpdateUsers(
    "settings",
    user?.id
  );

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    if (password !== repeatpassword) {
      setErrorMessage("le password non coincidono");
    } else if (score < 2) {
      setErrorMessage("password non sicura");
    } else {
      updateUsers({
        name: user.name,
        email: user.email,
        firstname: user.firstname,
        lastname: user.lastname,
        user_type: user.user_type,
        companies: user.companies,
        password: password,
      });
    }
  };

  useUpdateEffect(() => {
    if (isSuccess) {
      setLoading(false);
      toast.success(<SuccessAlert />);
      setPassword("");
      setRepeatpassword("");
    }
  }, [isSuccess]);

  useUpdateEffect(() => {
    if (isError) {
      setLoading(false);
      toast.error(<ErrorAlert />);
      setPassword("");
      setRepeatpassword("");
    }
  }, [isError]);

  return (
    <div className="relative">
      <p className="text-xs text-red absolute bottom-0 right-0 first-letter:uppercase">
        {errorMessage}
      </p>
      <Form.Root className="FormRoot w-full" onSubmit={onSubmit}>
        <div className="w-full flex items-center space-x-4 mb-5">
          <Form.Field className="FormField relative w-full" name="email">
            <div className="flex items-center justify-between mb-1.5">
              <Form.Label className="text-2xs text-grey-dark uppercase">
                {LABELS.INPUTS.new_password}
              </Form.Label>
            </div>
            <Form.Control asChild>
              <input
                className="w-full border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm truncate data-[invalid]:border-red"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                placeholder={LABELS.password}
                required
              />
            </Form.Control>
          </Form.Field>
          <Form.Field className="FormField relative w-full" name="password">
            <div className="flex items-center justify-between mb-1.5">
              <Form.Label className="text-2xs text-grey-dark uppercase">
                {LABELS.INPUTS.repeat_password}
              </Form.Label>
            </div>
            <Form.Control asChild>
              <input
                className="w-full border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm truncate data-[invalid]:border-red"
                type="password"
                value={repeatpassword}
                onChange={(e) => {
                  setRepeatpassword(e.target.value);
                }}
                placeholder={LABELS.password}
                required
              />
            </Form.Control>
          </Form.Field>
        </div>
        <PasswordStrengthBar
          password={password}
          scoreWords={["Debole", "Debole", "Okay", "Buona", "Ottima"]}
          shortScoreWord="Troppo corta"
          scoreWordStyle={{ fontSize: "12px" }}
          onChangeScore={(score) => {
            setScore(score);
          }}
        />
        <Form.Submit asChild>
          <Button type="submit" isLoading={loading} disabled={loading}>
            <span>{LABELS.salva}</span>
          </Button>
        </Form.Submit>
      </Form.Root>
    </div>
  );
};
