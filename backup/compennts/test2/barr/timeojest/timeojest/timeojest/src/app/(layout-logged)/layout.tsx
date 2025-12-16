"use client";
import "../globals.css";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { titlePages } from "../common/titlePages";
import { BreadCrumbRender } from "@/components/BreadCrumbRender";
import { useAppContext } from "@/context";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const auth = getAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(auth.currentUser);
  const [title, setTitle] = useState("");
  const { titleContext } = useAppContext();

  const pathname = usePathname();

  useEffect(() => {
    const matchedPage = titlePages.find((item) => item.path === pathname);
    if (matchedPage) {
      setTitle(matchedPage.title);
    } else {
      setTitle(titleContext);
    }
  }, [pathname, titleContext]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
      if (!firebaseUser) {
        router.push("/login");
      }
    });

    return () => unsubscribe();
  }, [auth, router]);

  return (
    <section className="ml-[70px]">
      {user && !loading ? (
        <>
          <Sidebar />
          <PageHeader title={title} />
          <div className="flex items-center justify-between pt-[20px] pb-[20px] px-[40px]">
            <BreadCrumbRender />
          </div>

          <div className="mx-[40px] mb-[20px]">{children}</div>
        </>
      ) : null}
    </section>
  );
}
