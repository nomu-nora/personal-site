import Link from "next/link";
import { Github, FileText, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col items-center justify-center gap-4">
          {/* SNS Links */}
          <div className="flex items-center gap-6">
            <Link
              href="https://note.com/your-account"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="note"
            >
              <FileText className="h-5 w-5" />
            </Link>
            <Link
              href="https://twitter.com/your-account"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="X (Twitter)"
            >
              <Twitter className="h-5 w-5" />
            </Link>
            <Link
              href="https://github.com/your-account"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {currentYear} 野村 浩平. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
