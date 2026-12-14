"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { footerNav, mainNav, site } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-green/15 bg-cream">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.shortName}, home`} className="shrink-0" onClick={() => setOpen(false)}>
          <Image src="/brand/ddi-kenya-logo.png" alt="" width={955} height={261} sizes="180px" preload className="h-10 w-auto min-[360px]:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-[1.15rem] text-[0.9375rem]">
            {mainNav.map(({ href, label }) => {
              const last = href === "/contact";
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isCurrent(href) ? "page" : undefined}
                    className={
                      last
                        ? "ml-1 block rounded-brand bg-green px-4 py-2 font-semibold whitespace-nowrap text-cream hover:bg-green-deep"
                        : "block border-b-2 border-transparent py-2 font-medium whitespace-nowrap hover:border-gold aria-[current=page]:border-green aria-[current=page]:text-green"
                    }
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="flex min-h-11 items-center gap-2 rounded-brand border border-green/40 px-3 font-semibold text-green xl:hidden"
        >
          {open ? <XIcon aria-hidden size={22} /> : <ListIcon aria-hidden size={22} />}
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-green/15 bg-cream xl:hidden"
      >
        <ul className="wrap grid gap-x-8 py-4 sm:grid-cols-2">
          {[...mainNav, ...footerNav].map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(href) ? "page" : undefined}
                className="block py-2.5 text-lg font-medium aria-[current=page]:font-bold aria-[current=page]:text-green aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-4"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
