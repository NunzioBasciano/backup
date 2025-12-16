"use client"
import { useSession } from "next-auth/react";
import { SignOut } from "@/components/auth/signOut";
import Link from "next/link";
import { HouseIcon } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <div className="flex flex-row">
      <nav className="flex flex-row w-full items-center justify-between p-4">
        <Link href="/">
          <HouseIcon />
        </Link>
        {session ? (
          <SignOut />
        ) : null }
      </nav>
    </div>
  )
}