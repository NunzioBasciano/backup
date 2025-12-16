"use client"
import { signOut } from "next-auth/react"
import { Button } from "../ui/button"

export function SignOut() { 
  return (
    // <button onClick={() => signOut({ callbackUrl: '/login' })}></button>
    <Button 
      variant="secondary" 
      onClick={() => signOut({ callbackUrl: '/login' })}
      className="hover:cursor-pointer"
    >
      Sign Out
    </Button>
  )
}