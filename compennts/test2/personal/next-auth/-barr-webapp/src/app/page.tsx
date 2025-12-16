import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-3 items-center justify-items-center min-h-screen">
      <main className="flex flex-col row-start-2 items-center">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2">
            <h1 className="t-h1 font-bold">Welcome</h1>
            <div className="text-center text-sm">
              Have an account?{" "}
              <Link href="/login" className="underline underline-offset-4">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
