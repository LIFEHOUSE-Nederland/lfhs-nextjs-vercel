"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { drawerItems } from "@/content/site";
import { ArrowUpRightIcon, CloseIcon } from "./icons";
import styles from "./Drawer.module.css";

type DrawerProps = {
  open: boolean;
  onClose: () => void;
  activeSection?: string;
};

export default function Drawer({ open, onClose, activeSection }: DrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape sluit het menu; scroll van de pagina blijft vergrendeld zolang het open is.
  useEffect(() => {
    if (!open) return;

    panelRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus();

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      // Houd focus binnen het paneel.
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [open, onClose]);

  return (
    <div
      id="site-drawer"
      className={`${styles.drawer} ${open ? styles.open : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
    >
      <button className={styles.bg} type="button" aria-label="Sluit menu" onClick={onClose} />
      <aside className={styles.panel} ref={panelRef}>
        <div className={styles.head}>
          <span className={styles.brand}>
            <Image src="/assets/logo.png" alt="" width={22} height={22} />
            <span>lifehouse</span>
          </span>
          <button
            className={styles.close}
            type="button"
            onClick={onClose}
            aria-label="Sluit menu"
            ref={closeRef}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className={styles.nav} aria-label="Volledig menu">
          {drawerItems.map((item, index) => {
            const isActive = Boolean(activeSection && item.href === `#${activeSection}`);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={isActive ? styles.active : undefined}
                aria-current={isActive ? "true" : undefined}
                {...(item.external ? { target: "_blank", rel: "noopener" } : {})}
              >
                <span className={styles.n}>{String(index + 1).padStart(2, "0")}</span>
                <span>{item.label}</span>
                {item.external ? <ArrowUpRightIcon className={styles.extIcon} /> : null}
              </a>
            );
          })}
        </nav>
      </aside>
    </div>
  );
}
