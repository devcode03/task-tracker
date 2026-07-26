"use client";
import Image from "next/image";
import { ReactNode, useEffect, useRef, useState } from "react";
import logo from "@/app/icon.png";
import { Avt, Lgt, UserIcon, MoonIcon, SunIcon } from "@/components/ui/Icons";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import Loader from "@/components/ui/Loader";

export default function Header({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "light";
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });
  const menuRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "";
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);

  if (!session?.user) return <>{children}</>;

  const { name, email, image } = session.user;

  async function handleLoggOff() {
    setLoading(true);
    await signOut({ callbackUrl: "/auth/signin" });
    setLoading(false);
  }

  return (
    <main className="pb-20">
      <Loader isLoading={loading} />
      <header className="flex justify-between items-center px-6 py-4">
        <h1 className="font-[family-name:var(--fd)] text-4xl font-semibold text-(--tx) flex items-center gap-2">
          <Image src={logo} alt="logo" height={32} width={32} />
          Flow
        </h1>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="flex items-center justify-center w-9 h-9 rounded-full hover:border-(--ac) transition-colors text-(--tx) border-2 border-(--br2) "
            aria-label="Profile menu"
          >
            {image ? (
              <Image
                src={image}
                alt={name ?? "user"}
                width={36}
                height={36}
                className="object-over rounded-full"
              />
            ) : (
              <div className="w-full h-full bg-(--ac) flex items-center justify-center text-black font-semibold text-sm ">
                {name?.charAt(0).toUpperCase()}{" "}
              </div>
            )}
          </button>

          {open && (
            <div className="[font-family:var(--fm)] absolute right-0 mt-2 w-48 rounded-xl border border-(--br2) bg-(--s1) shadow-lg overflow-hidden z-50">
              <div className="py-1">
                <p className="text-m font-medium text-(--tx) truncate px-4 pt-2.5 ">
                  {name}{" "}
                </p>
                <p className="font-medium text-(--tx) truncate px-4 pt-1 pb-2.5 text-[12px] [font-family:var(--fm)] tracking-widest">
                  {email}{" "}
                </p>
                <Link
                  href=""
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-(--tx) hover:text-(--ac) transition-colors"
                >
                  <UserIcon />
                  Edit Profile
                </Link>

                <button
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-(--tx) hover:text-(--ac) transition-colors w-full text-left"
                  onClick={() => setLight(!light)}
                >
                  {light ? <SunIcon /> : <MoonIcon />}
                  Toggle Theme
                </button>
                <Link
                  href=""
                  onClick={handleLoggOff}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-(--tx) hover:text-(--fa) transition-colors"
                >
                  <Lgt />
                  Sign Out
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
      {children}
    </main>
  );
}
