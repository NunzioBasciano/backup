"use client"
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  return (
    <main className="flex flex-col row-start-2 items-center">
      <h1 className="t-h1 mb-8">Dashboard</h1>
      <div className="w-2xl p-4">
        <p className="mb-2 font-medium">User session:</p>
        <code className="flex bg-gray-50 border border-gray-200 p-4 rounded-[4px] overflow-auto">{JSON.stringify(session)}</code>
      </div>
      <div className="w-2xl p-4">
        <p className="mb-2 font-medium">Public routes:</p>
        <code className="flex bg-gray-50 border border-gray-200 p-4 rounded-[4px] overflow-auto">
            '/',<br />
            '/login',<br />
            '/register',<br />
            '/forgot-password',<br />
            '/reset-password'<br />
        </code>
      </div>
      <div className="w-2xl p-4">
        <p className="mb-2 font-medium">Protected routes:</p>
        <code className="flex bg-gray-50 border border-gray-200 p-4 rounded-[4px] overflow-auto">
          '/dashboard',<br />
          '/profile'
        </code>
      </div>
    </main>
  );
}
