"use client";

import { NavMapper } from "@/components";
import Loading from "@/public/svg/bouncing-circles.svg";
import Logo from "@/public/svg/logo.svg";
import "@/style/toastify.css";
import { WithChildren } from "@/types";
import { useSession } from "next-auth/react";
import { ToastContainer, cssTransition } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

export default function RootLayout({ children }: WithChildren) {
  const Animat = cssTransition({
    collapse: false,
    enter: "animate-sideShow",
    exit: "animate-sideHide",
  });

  const { data: session, update } = useSession();
  return session ? (
    <section>
      <NavMapper session={session} updateSession={update}>
        <div className="min-h-screen-no-header pl-sidebar bg-grey-light">
          {children}
        </div>
      </NavMapper>
      <ToastContainer
        transition={Animat}
        position="bottom-right"
        icon={false}
        hideProgressBar={true}
        closeButton={false}
      />
    </section>
  ) : (
    <div className="w-full h-screen bg-grey-light flex flex-col items-center justify-center">
      <Logo className="mb-5 w-32" />
      <Loading className="w-20 h-20" />
    </div>
  );
}
