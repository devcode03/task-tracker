"use client";

import Link from "next/link";
import { useState } from "react";
import logo from "@/app/icon.png";
import Image from "next/image";
import { signIn } from "next-auth/react";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignIn() {
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password");
      setLoading(false);
    } else {
      window.location.href = "/today";
    }
  }

  return (
    <main className="min-h-screen bg-(--bg) flex flex-col items-center justify-center px-6">
      <div className="text-center mb-8">
        <h1 className="font-[family-name:var(--fd)] text-4xl font-semibold text-(--tx) relative ">
          <Image
            src={logo}
            alt="logo"
            height={32}
            width={32}
            className="absolute top-1"
          />
          Flow
        </h1>
        <p className=" text-sm text-(--tx2) mt-1 font-light ">
          Your daily task tracker
        </p>
      </div>
      <div className="w-full max-w-sm bg-(--s1) border border-(--br) rounded-2xl p-6 tracking-wider">
        <h2 className="text-base font-medium  text-(--tx) mb-5 ">
          Sign in to continue
        </h2>

        {error && (
          <div className="bg-(--fad) border border-(--fa) rounded-xl px-4 py-3 mb-4 text-(--fa) text-sm  ">
            {error}
          </div>
        )}

        <button
          onClick={() => signIn("google", { callbackUrl: "/today" })}
          className="w-full flex items-center justify-center gap-3 border border-(--br2) bg-(--s2)  rounded-xl py-3 text-sm text-(--tx) hover:border-(--br2) hover:bg-(--s3) transition-colors mb-4"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-(--br) " />
          <span className="text-xs text-(--tx3) font-[family-name:var(--fm)] ">
            or
          </span>
          <div className="flex-1 h-px bg-(--br) " />
        </div>

        <div className="mb-3">
          <label className="uppercase text-xs font-medium text-(--tx2) tracking-widest font-[family-name:var(--fm)] block mb-2 ">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-(--s2) border border-(--br) rounded-xl px-4 py-3 text-sm text-(--tx) outline-none placeholdee:text-(--tx3) focus:border-(--ac) transition-colors "
          />
        </div>
        <div className="mb-5">
          <label className="uppercase text-xs font-medium text-(--tx2) tracking-widest font-[family-name:var(--fm)] block mb-2 ">
            password
          </label>
          <input
            type="email"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="**********"
            className="w-full bg-(--s2) border border-(--br) rounded-xl px-4 py-3 text-sm text-(--tx) outline-none placeholdee:text-(--tx3) focus:border-(--ac) transition-colors "
          />
        </div>

        <button
          disabled={loading || !email || !password}
          onClick={handleSignIn}
          className="w-full bg-(--ac) text-black font-medium rounded-xl py-3 text-sm transition-opacity disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p className="text-center text-sm text-(--tx3) mt-4 ">
          Don&apos;t have an account?{" "}
          <Link href={"/auth/signup"} className="text-(--ac) hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
function GoogleIcon() {
  return (
    // <?xml version="1.0" encoding="utf-8"?><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
    <svg
      width="18"
      height="18"
      viewBox="-3 0 262 262"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid"
    >
      <path
        d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"
        fill="#4285F4"
      />
      <path
        d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"
        fill="#34A853"
      />
      <path
        d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782"
        fill="#FBBC05"
      />
      <path
        d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"
        fill="#EB4335"
      />
    </svg>
  );
}
