"use client";

import { useState } from "react";
import { site } from "@/data/site";

export function Email() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }
  return (
    <div className="email">
      <a href={`mailto:${site.email}`}>{site.email}</a>
      <button type="button" className="pill pill--clear" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
    </div>
  );
}
