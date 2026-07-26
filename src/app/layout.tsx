import { Outfit, JetBrains_Mono } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import { Metadata } from "next";
import "./globals.css";
import NavWrapper from "@/components/layout/BottomNav";
import { TaskStoreProvider } from "@/context/TaskContext";
import Header from "./header/header";
import SessionWrapper from "@/components/auth/SessionWrapper";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const cormorantGarmond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Flow",
  description: "Plan your day. Track your tasks. Stay on top — with Flow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetBrainsMono.variable} ${cormorantGarmond.variable}`}
    >
      <body>
        <SessionWrapper>
          <div className="max-w-sm mx-auto min-h-screen relative overflow-hidden">
            <TaskStoreProvider>
              <Header>{children}</Header>
              <NavWrapper />
            </TaskStoreProvider>
          </div>
        </SessionWrapper>
      </body>
    </html>
  );
}
