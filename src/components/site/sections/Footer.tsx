import { ArrowUp } from "lucide-react";
import { brand, navLinks } from "@/content/site";
import { Logo } from "../Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-border px-5 pt-14 pb-8 sm:px-8">
      <div
        aria-hidden="true"
        className="bg-gradient-neon absolute inset-x-0 -top-px mx-auto h-px max-w-3xl opacity-70"
      />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {brand.tagline}. We help ambitious brands win search today and in the AI-first era
              ahead.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1 sm:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">© 2026 {brand.name}. All rights reserved.</p>
          <a
            href="#top"
            className="glass inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-medium transition-colors hover:border-neon-cyan/60 hover:text-neon-cyan"
          >
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
