import "@ant-design/v5-patch-for-react-19";
import { ReactNode } from "react";
import { UserInfo } from "firebase/auth";
import { getTokens } from "next-firebase-auth-edge";
import { cookies } from "next/headers";
import { clientConfig, serverConfig } from "@/firebase/config";

export type User = UserInfo | null;

interface AppProps {
  children?: ReactNode;
}

export default async function App(props: AppProps) {
  const { children } = props;

  const tokens = await getTokens(await cookies(), {
    apiKey: clientConfig.apiKey,
    cookieName: serverConfig.cookieName,
    cookieSignatureKeys: serverConfig.cookieSignatureKeys,
    serviceAccount: serverConfig.serviceAccount,
  });

  return <main className="w-full">{children}</main>;
}
