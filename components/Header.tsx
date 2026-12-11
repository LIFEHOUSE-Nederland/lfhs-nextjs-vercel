"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navItems, scrollSpyIds } from "@/content/site";
import Drawer from "./Drawer";
import { MenuIcon } from "./icons";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState(scrollSpyIds[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    setMenuOpen(false);
    menuBtnRef.current?.focus({ preventScroll: true });
  }, []);

  // Scroll-spy: alleen op de homepage, omdat de secties daar op één pagina staan.
  useEffect(() => {
    if (!isHome) return;

    function onScroll() {
      const y = window.scrollY + 140;
      let active = scrollSpyIds[0];
      for (const id of scrollSpyIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= y) active = id;
      }
      setActiveSection(active);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  function resolveHref(href: string) {
    if (!isHome && href.startsWith("#")) return `/${href}`;
    return href;
  }

  return (
    <>
      <header className={styles.header}>
        {isHome ? (
          <a href="#home" className={styles.brand} aria-label="LIFEHOUSE home">
            <Image src="/assets/logo.png" alt="" width={22} height={22} priority />
            <span>lifehouse</span>
          </a>
        ) : (
          <Link href="/" className={styles.brand} aria-label="LIFEHOUSE home">
            <Image src="/assets/logo.png" alt="" width={22} height={22} priority />
            <span>lifehouse</span>
          </Link>
        )}

        <nav className={styles.nav} aria-label="Hoofdnavigatie">
          {navItems.map((item) => {
            const isActive = isHome && item.href === `#${activeSection}`;
            const href = resolveHref(item.href);

            if (item.external || isHome) {
              return (
                <a
                  key={item.label}
                  href={href}
                  className={isActive ? styles.active : undefined}
                  aria-current={isActive ? "true" : undefined}
                  {...(item.external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  <span className={styles.dot} />
                  {item.label}
                </a>
              );
            }

            return (
              <Link key={item.label} href={href}>
                <span className={styles.dot} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          ref={menuBtnRef}
          className={styles.menuBtn}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="site-drawer"
        >
          <MenuIcon />
        </button>
      </header>

      <Drawer
        open={menuOpen}
        onClose={handleClose}
        activeSection={isHome ? activeSection : undefined}
      />
    </>
  );
}
