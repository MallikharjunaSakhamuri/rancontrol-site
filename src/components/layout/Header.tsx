"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { asset, cta, nav } from "@/config/site";

const norm = (p: string) => (p.endsWith("/") ? p : `${p}/`);

export function Header() {
  const pathname = norm(usePathname() ?? "/");
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="wrap flex h-[76px] items-center justify-between gap-6 lg:h-[84px]">
        <Link href="/" className="shrink-0" aria-label="RANControl home">
          <img
            src={asset("/brand/rancontrol-logo-480.png")}
            srcSet={`${asset("/brand/rancontrol-logo-480.png")} 480w, ${asset("/brand/rancontrol-logo-960.png")} 960w`}
            sizes="170px"
            width={480}
            height={160}
            alt="RANControl"
            className="h-[50px] w-auto lg:h-[58px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {nav.filter((n) => n.href !== "/contact/").map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-[0.97rem] font-medium transition-colors hover:text-blue ${
                      active ? "text-blue after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-blue" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <span className="h-6 w-px bg-line" aria-hidden="true" />
          <Link
            href="/contact/"
            aria-current={pathname.startsWith("/contact/") ? "page" : undefined}
            className={`text-[0.97rem] font-medium hover:text-blue ${pathname.startsWith("/contact/") ? "text-blue" : "text-ink"}`}
          >
            Contact
          </Link>
          <Link
            href={cta.demo.href}
            className="inline-flex min-h-11 items-center rounded-[6px] bg-navy px-5 font-display text-[0.95rem] font-semibold text-white transition-colors hover:bg-navy-3"
          >
            {cta.demo.label}
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-line text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap py-4">
          <ul className="divide-y divide-line">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                  className={`block py-3.5 text-lg font-medium ${pathname.startsWith(item.href) ? "text-blue" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={cta.demo.href}
            className="mt-4 flex min-h-12 items-center justify-center rounded-[6px] bg-navy font-display font-semibold text-white"
          >
            {cta.demo.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
