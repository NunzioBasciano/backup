"use client"

import { Button } from "@/components/ui/button"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Loader2Icon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from "react";
import { getSession, signIn } from "next-auth/react";
import { DefaultSession } from 'next-auth';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { OtpSchema, OtpFormSchema } from "@/schema/otp";

interface Sessionup extends DefaultSession {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    requiresOtp?: boolean;
  };
}

export function Otp({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<OtpFormSchema>({
    resolver: zodResolver(OtpSchema),
    defaultValues: {
      pin: "",
    },
  })

  const onSubmit = async (data: OtpFormSchema) => {

    const session: Sessionup | null = await getSession();
    const email = session?.user?.email;

    const result = await signIn('credentials', {
      redirect: false,
      email: email,
      code: data.pin,
      remember_device: true,
    });

    if (!result?.ok && result?.error) {
      return
    }

    if (result?.ok) {
      router.push('/dashboard');
    }
    setIsLoading(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6">
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>One-Time Password</FormLabel>
              <FormControl>
                <InputOTP maxLength={6} {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormDescription>
                Please enter the one-time password sent to your phone.
              </FormDescription>
              <FormMessage />
            </FormItem>
            )}
        />
        <Button type="submit" className="w-full mt-4" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2Icon className="animate-spin" />
              Attendi...
            </>
          ): (
            <>
              Invia
            </>
          )}
        </Button>
      </form>
    </Form>
  )
}