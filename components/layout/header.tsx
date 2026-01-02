import Link from "next/link";
import Navigation from "./navigation";

export default function Header() {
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
