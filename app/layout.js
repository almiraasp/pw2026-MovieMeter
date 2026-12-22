import "./globals.css";
import { Outfit, Geist_Mono } from "next/font/google";
import RetroFrameShell from "@/components/layout/RetroFrameShell";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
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
      className={`${outfit.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RetroFrameShell>{children}</RetroFrameShell>
      </body>
    </html>
  );
}
