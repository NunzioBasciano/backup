"use client";
import Link from "next/link";
import React from "react";
import { Button } from "antd";
import { getAuth, signOut } from "firebase/auth";
import { app } from "@/firebase/config";
import { usePathname, useRouter } from "next/navigation";
import FloatImage from "./images/FloatImage";
import BarrImage from "./images/BarrImage";
import NotionImage from "./images/NotionImage";
import LogoutImage from "./images/LogoutImage";

function Sidebar() {
  const router = useRouter();
  const pathName = usePathname();

  const handleLogout = async () => {
    await signOut(getAuth(app));
    await fetch("/api/logout");
    router.replace("/login");
  };
  return (
    <div className="flex flex-col justify-between w-[70px] h-[100dvh] p-[15px] bg-gray100 border-r border-gray100 fixed top-0 left-0">
      {/* CONTAINER LINKS */}
      <div className="flex flex-col gap-[30px]">
        <Link className="w-[40px] h-[40px]" href={"/"}>
          <BarrImage />
        </Link>
        {/* CONTAINER NOTION/FLOAT */}
        <nav className="flex flex-col gap-[10px]">
          <Link
            href={"/float"}
            className={`w-[40px] h-[40px] bg-white flex items-center justify-center rounded-[8px] ${
              pathName.startsWith("/float") ? "border-[3px] border-purple" : ""
            }`}
          >
            <FloatImage />
          </Link>
          <Link
            className={`w-[40px] h-[40px] bg-white flex items-center justify-center rounded-[8px] ${
              pathName.startsWith("/notion") ? "border-[3px] border-purple" : ""
            }`}
            href={"/notion"}
          >
            <NotionImage />
          </Link>
        </nav>
      </div>
      <Button
        className="p-0 w-[40px] h-[40px] bg-gray50 border-none"
        onClick={handleLogout}
      >
        <LogoutImage />
      </Button>
    </div>
  );
}

export default Sidebar;
