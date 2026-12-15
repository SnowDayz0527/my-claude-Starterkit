import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { GalleryNav } from "@/components/layout/gallery-nav";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SnowDayz",
  description: "사진과 메모로 추억을 간직하세요",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b">
          {/* 데스크톱: 로고(왼쪽) · 메뉴(가운데) 한 줄 / 모바일: 로고 아래 메뉴 */}
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-6 sm:px-10 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6">
            <Link href="/" className="text-xl font-semibold md:justify-self-start">
              ❄️ SnowDayz
            </Link>
            <Suspense fallback={<div className="h-9" />}>
              <GalleryNav />
            </Suspense>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:px-10">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
