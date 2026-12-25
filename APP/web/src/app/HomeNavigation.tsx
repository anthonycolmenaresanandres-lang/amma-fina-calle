"use client";

import { ArrowUpRight, Equal, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const links = [
  { label: "Games", href: "#games" },
  { label: "Restaurant QR menus", href: "/for-restaurants" },
  { label: "Menu demo", href: "#restaurants" },
  { label: "Client work", href: "#work" },
  { label: "Support", href: "/contact#support" },
];

export function HomeNavigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // On touch devices, tapping a button does not always give it focus.
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <header
      ref={header}
      className={styles.header}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={styles.headerInner}>
        <a href="#main-content" className={styles.brand} onClick={() => setOpen(false)}>
          <strong>Fina Calle</strong>
          <span>by AMMA Ventures</span>
        </a>
        <button
          ref={toggle}
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="home-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <>Close <X aria-hidden="true" /></> : <>Menu <Equal aria-hidden="true" /></>}
        </button>
        <nav id="home-links" aria-label="Main" className={styles.links} data-open={open}>
          {links.map(({ label, href }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/request-update" className={styles.talk} onClick={() => setOpen(false)}>
            Discuss a project <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
