"use client";
import { Button } from "@/components";
import { LABELS } from "@/constants";
import { usePostUserPswForgot } from "@/hooks";
import * as Form from "@radix-ui/react-form";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

export const ForgotPasswordForm = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { postUserPswForgot, isSuccess, isError } = usePostUserPswForgot();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    postUserPswForgot({ email: email });
  };

  useUpdateEffect(() => {
    if (isSuccess) {
      setLoading(false);
      setSuccessMessage("link per resert password inviato!");
    }
  }, [isSuccess]);

  useUpdateEffect(() => {
    if (isError) {
      setLoading(false);
      setErrorMessage("errore");
    }
  }, [isError]);

  return (
    <div className="relative">
      <p className="text-xs text-red absolute top-[-30px] left-0 first-letter:uppercase">
        {errorMessage}
      </p>
      <p className="text-xs text-green absolute top-[-30px] left-0 first-letter:uppercase">
        {successMessage}
      </p>
      <Form.Root className="FormRoot w-full" onSubmit={onSubmit}>
        <Form.Field className="FormField relative mb-5" name="email">
          <div className="flex items-center justify-between mb-1.5">
            <Form.Label className="text-xs text-white uppercase">
              {LABELS.INPUTS.email}
            </Form.Label>
            <Form.Message
              className="FormMessage text-xs text-red absolute top-0 right-0"
              match="valueMissing"
            >
              {LABELS.enter_email}
            </Form.Message>
            <Form.Message
              className="FormMessage text-xs text-red absolute top-0 right-0"
              match="typeMismatch"
            >
              {LABELS.provide_email}
            </Form.Message>
          </div>
          <Form.Control asChild>
            <input
              className="w-full border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm truncate"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              placeholder={LABELS.es_email}
              required
            />
          </Form.Control>
        </Form.Field>

        <Form.Submit asChild>
          <Button type="submit" isLoading={loading} disabled={loading}>
            <span>{LABELS.send}</span>
          </Button>
        </Form.Submit>
      </Form.Root>
    </div>
  );
};
