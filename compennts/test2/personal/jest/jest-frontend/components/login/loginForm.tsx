"use client";
import { Button } from "@/components";
import { LABELS } from "@/constants";
import * as Form from "@radix-ui/react-form";

// signin fornito dalla libreria next auth
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const LoginForm = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    const result = await signIn("credentials", {
      email: email,
      password: password,
      redirect: false,
    });
    if (!result?.error) {
      router.push("/");
    } else {
      setErrorMessage(LABELS.login_error);
    }
    setLoading(false);
  };
  return (
    <div className="relative">
      <p className="text-xs text-red absolute top-[-30px] left-0 first-letter:uppercase">
        {errorMessage}
      </p>
      <Form.Root className="FormRoot w-full" onSubmit={handleSubmit}>
        <Form.Field className="FormField relative mb-3" name="email">
          <div className="flex items-center justify-between mb-1.5">
            <Form.Label className="text-xs text-white uppercase">
              {LABELS.email}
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
        <Form.Field className="FormField relative mb-1" name="password">
          <div className="flex items-center justify-between mb-1.5">
            <Form.Label className="text-xs text-white uppercase">
              Password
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
        <button
          type="button"
          className="block text-xs text-white underline first-letter:uppercase mb-5"
          onClick={(e) => {
            e.preventDefault();
            router.push("/forgotPassword");
          }}
        >
          {LABELS.INPUTS.forgot_password}
        </button>
        <Form.Submit asChild>
          <Button type="submit" isLoading={loading} disabled={loading}>
            <span>{LABELS.entra}</span>
          </Button>
        </Form.Submit>
      </Form.Root>
    </div>
  );
};
