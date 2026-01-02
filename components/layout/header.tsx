"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Navigation from "./navigation";

export default function Header() {
  const pathname = usePathname();
  const isProjectsPage = pathname === "/projects";
  const isProjectDetailPage = pathname?.startsWith("/projects/") && pathname !== "/projects";

  // /projects または /projects/[slug] の場合はシンプルヘッダー
  if (isProjectsPage || isProjectDetailPage) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center max-w-7xl">
          {isProjectsPage ? (
            <Link
              href="/"
              className="flex items-center gap-2 font-medium hover:text-primary transition-colors"
            >
              <span className="text-xl">🏠</span>
              <span>ホームに戻る</span>
            </Link>
          ) : (
            <Link
              href="/projects"
              className="flex items-center gap-2 font-medium hover:text-primary transition-colors"
            >
              <span className="text-xl">←</span>
              <span>ツール一覧に戻る</span>
            </Link>
          )}
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl">
        <Link href="/" className="font-bold text-xl hover:text-primary transition-colors">
          野村 幸平
        </Link>
        <Navigation />
      </div>
    </header>
  );
}
