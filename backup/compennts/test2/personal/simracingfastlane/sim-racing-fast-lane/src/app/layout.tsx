import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "@/components/layout/Footer";
import WindowBox from "@/components/layout/WindowBox";

const openSans = Open_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sim Racing Fast Lane",
    template: `%s - Sim Racing Fast Lane`,
  },
  description:
    "Sim Racing Fast Lane - Community, eventi e risorse per appassionati di sim racing.",
  verification: {
    google: "Fvo7YDx93LmDhktwsCl4Q3irA5ehhcPatngo3wcIt54",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <head />
      <body id="body" className={`${openSans.className}antialiased`}>
        {/*        <Header /> */}
        <WindowBox>{children}</WindowBox>
        {/*        <Footer /> */}
      </body>
    </html>
  );
}
