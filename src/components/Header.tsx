"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      if (Math.abs(scrollY - last) < 8) return;
      setAway(scrollY > last && scrollY > innerHeight);
      last = scrollY;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="header" data-open={open || undefined} data-away={away || undefined}>
      <Link href="/" className="header__name" onClick={close}>{site.name}</Link>
      <nav id="menu" aria-label="Main">
        <Link href="/#projects" onClick={close}>Projects</Link>
        <Link href="/#experience" onClick={close}>Experience</Link>
        <Link href="/#certifications" onClick={close}>Certifications</Link>
        <Link href="/#contact" onClick={close}>Contact</Link>
        <a href={site.links.cv} download onClick={close}>Resume</a>
      </nav>
      <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
    </header>
  );
}
