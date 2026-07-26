"use client";
import Image from "next/image";
import logo from "@/app/icon.png";
import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function SignUpPage() {
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignUp() {
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      setLoading(false);
      return;
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (result?.error) {
      setError("Account created but sign in failed. Please sign in manually.");
      setLoading(false);
    } else {
      window.location.href = "/today";
    }
  }

  return (
    <main className="min-h-screen bg-(--bg) flex flex-col items-center justify-center px-6 ">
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
        <h2 className="text-base font-light text-(--tx) mb-5 ">
          Create your account
        </h2>
        {error && (
          <div className="bg-(--fad) border border-(--fa) rounded-xl px-4 py-3 mb-4 text-(--fa) text-sm  ">
            {error}
          </div>
        )}

        <div className="mb-3">
          <label className="uppercase text-xs font-medium text-(--tx2) tracking-widest font-[family-name:var(--fm)] block mb-2 ">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full bg-(--s2) border border-(--br) rounded-xl px-4 py-3 text-sm text-(--tx) outline-none placeholdee:text-(--tx3) focus:border-(--ac) transition-colors "
          />
        </div>
        <div className="mb-3">
          <label className="uppercase text-xs font-medium text-(--tx2) tracking-widest font-[family-name:var(--fm)] block mb-2 ">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="You@example.com"
            className="w-full bg-(--s2) border border-(--br) rounded-xl px-4 py-3 text-sm text-(--tx) outline-none placeholdee:text-(--tx3) focus:border-(--ac) transition-colors "
          />
        </div>
        <div className="mb-3">
          <label className="uppercase text-xs font-medium text-(--tx2) tracking-widest font-[family-name:var(--fm)] block mb-2 ">
            password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min. 8 Characters"
            className="w-full bg-(--s2) border border-(--br) rounded-xl px-4 py-3 text-sm text-(--tx) outline-none placeholdee:text-(--tx3) focus:border-(--ac) transition-colors "
          />
        </div>
        <button
          disabled={loading || !email || !password}
          onClick={handleSignUp}
          className="w-full bg-(--ac) text-black font-medium rounded-xl py-3 text-sm transition-opacity disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-center text-sm text-(--tx3) mt-4 ">
          Already have an account?{" "}
          <Link href={"/auth/signin"} className="text-(--ac) hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
