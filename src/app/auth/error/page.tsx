"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function AuthErrorPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  return (
    <main className="min-h-screen bg-(--bg) flex felx-col items-center justify-center px-6 ">
      <div className="w-full max-w-sm bg-(--s1) border border-(--br) rounded-2xl p-6 text-center ">
        <h1 className="text-(--fa) text-xl font-medium mb-2 ">
          Authentication Error
        </h1>
        <p className="text-(--tx2) text-sm mb-4 font-[family-name:var(--fm)] ">
          {error}
        </p>
        <Link
          href="/auth/signin"
          className="text-(--ac) text-sm hover:underline "
        >
          Back to Sign In
        </Link>
      </div>
    </main>
  );
}
