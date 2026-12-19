import "./globals.css";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import UserNav from "@/components/auth/UserNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "MOVIEMETER",
  description: "Platform katalog, rating, dan ulasan film.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <Link
              href="/"
              className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
            >
              MOVIEMETER
            </Link>
            <UserNav />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
