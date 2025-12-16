"use client";
import { Button } from "antd";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { auth } from "@/firebase/config";
import { LOGOUT } from "@/app/common/constant";

export default function Logout() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    Cookies.remove("token");
    router.push("/login");
  };

  return (
    <p>
      <Button onClick={() => handleLogout()}>{LOGOUT.LOGOUT}</Button>
    </p>
  );
}
