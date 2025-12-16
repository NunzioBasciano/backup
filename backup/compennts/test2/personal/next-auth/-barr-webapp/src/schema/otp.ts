import { z } from "zod"

export const OtpSchema = z.object({
  pin: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
})

// export the type with Typescript inference
export type OtpFormSchema = z.infer<typeof OtpSchema>;