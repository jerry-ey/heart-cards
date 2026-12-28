import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../../data/content";
import { cn } from "../../lib/cn";
import { Container } from "../ui/Container";
import { MiniCart } from "../features/MiniCart";
import { Logo } from "../ui/Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hysteresis avoids flicker when the header resizes around the threshold.
  useEffect(() => {
    const onScroll = () =>
      setScrolled((prev) => (prev ? window.scrollY > 10 : window.scrollY > 80));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Fixed-height spacer so content doesn't jump when the header shrinks */}
      <div aria-hidden="true" className="h-26 sm:h-32" />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-line bg-white transition-shadow duration-300",
          scrolled && "shadow-soft",
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "overflow-hidden border-white bg-[url(/images/header-banner.png)] bg-cover bg-center transition-all duration-300",
            scrolled ? "h-0 border-b-0" : "h-10 border-b-4 sm:h-12",
          )}
        />
        <Container
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            scrolled ? "h-20" : "h-16 sm:h-20",
          )}
        >
          <Link
            to="/"
            aria-label="The Heart Cards home"
            className={cn(
              "relative z-10 transition-all duration-300",
              scrolled ? "self-center" : "-mt-8 self-start sm:-mt-10",
            )}
          >
            <Logo
              className={cn(
                "drop-shadow-md transition-all duration-300",
                scrolled ? "h-16 sm:h-20" : "h-24 sm:h-28",
              )}
            />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-brand-50 hover:text-brand-700",
                    isActive ? "bg-brand-50 text-brand-700" : "text-ink-muted",
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <MiniCart />
            <button
              type="button"
              className="rounded-lg p-2 text-ink md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Toggle menu"
              onClick={() => setOpen((o) => !o)}
            >
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </Container>
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-line bg-white md:hidden"
          >
            <Container className="flex flex-col py-3">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "rounded-lg px-3 py-3 font-medium",
                      isActive
                        ? "bg-brand-50 text-brand-700"
                        : "text-ink-muted",
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </Container>
          </nav>
        )}
      </header>
    </>
  );
}
