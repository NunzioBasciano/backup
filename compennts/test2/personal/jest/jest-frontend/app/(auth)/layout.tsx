import { WithChildren } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jest - Login",
  description: "Jest",
};

export default function RootLayout({ children }: WithChildren) {
  return <section>{children}</section>;
}
