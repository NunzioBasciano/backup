"use client";

import { Button } from "@/components";
import { LABELS } from "@/constants";
import { usePostUserPswSet } from "@/hooks";
import * as Form from "@radix-ui/react-form";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import PasswordStrengthBar from "react-password-strength-bar";
import { useUpdateEffect } from "usehooks-ts";

export const SetPasswordForm = () => {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [repeatpassword, setRepeatpassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [mailto, setMailto] = useState(false);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);

  const searchParams = useSearchParams();

  // const params = searchParams?.toString().split("&");
  // const key = decodeURIComponent(params?.[1].split("=")[1] as string);
  const key = decodeURIComponent(searchParams?.get("key") ?? "").replaceAll(
    " ",
    "+"
  );

  const { postUserPswSet, isSuccess, isError, error } = usePostUserPswSet();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setMailto(false);
    if (password !== repeatpassword) {
      setErrorMessage("le password non coincidono");
    } else if (score < 2) {
      setErrorMessage("password non sicura");
    } else {
      postUserPswSet({
        key: key ?? "",
        password: password,
        retypepassword: repeatpassword,
      });
    }
  };

  useUpdateEffect(() => {
    if (isSuccess) {
      setLoading(false);
      router.push("/login");
    }
  }, [isSuccess]);

  useUpdateEffect(() => {
    if (isError) {
      if (error.response.status === 410) {
        setErrorMessage(
          "token scaduto - chiedere all'admin di inviare nuovamente la mail di attivazione"
        );
      } else {
        setMailto(true);
        setErrorMessage("errore sconosciuto - contattare ");
      }
      setLoading(false);
    }
  }, [isError]);

  return (
    <div className="relative">
      <p className="text-xs text-red absolute top-[-40px] left-0 first-letter:uppercase">
        {errorMessage}{" "}
        {mailto ? (
          <a href="mailto:team@barr.digital" className="underline">
            team@barr.digital
          </a>
        ) : null}
      </p>
      <Form.Root className="FormRoot w-full" onSubmit={onSubmit}>
        <Form.Field className="FormField relative mb-3" name="email">
          <div className="flex items-center justify-between mb-1.5">
            <Form.Label className="text-xs text-white uppercase">
              {LABELS.INPUTS.new_password}
            </Form.Label>
            <Form.Message
              className="FormMessage text-xs text-red absolute top-0 right-0"
              match="valueMissing"
            >
              {LABELS.enter_password}
            </Form.Message>
          </div>
          <Form.Control asChild>
            <input
              className="w-full border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm truncate"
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
        <Form.Field className="FormField relative mb-5" name="password">
          <div className="flex items-center justify-between mb-1.5">
            <Form.Label className="text-xs text-white uppercase">
              {LABELS.INPUTS.repeat_password}
            </Form.Label>
            <Form.Message
              className="FormMessage text-xs text-red absolute top-0 right-0"
              match="valueMissing"
            >
              {LABELS.enter_password}
            </Form.Message>
          </div>
          <Form.Control asChild>
            <input
              className="w-full border border-1 border-grey-blue rounded py-1.5 px-2.5 text-sm truncate"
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
            <span>{LABELS.send}</span>
          </Button>
        </Form.Submit>
      </Form.Root>
    </div>
  );
};
