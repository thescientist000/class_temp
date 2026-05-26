import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { AuthButton } from "@/components/AuthButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "농업 서비스 과제 공유 플랫폼",
  description: "학생 농업 서비스 과제를 카드 형태로 공유하는 플랫폼"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">
            Agri Service Studio
          </Link>
          <nav>
            <Link className="button ghost" href="/">
              전체 과제
            </Link>
            <Link className="button primary" href="/new">
              과제 업로드
            </Link>
            <AuthButton />
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
