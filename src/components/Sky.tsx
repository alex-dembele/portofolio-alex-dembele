"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Engine = Awaited<ReturnType<(typeof import("@/sky/engine"))["createSky"]>>;

/** Lives in the layout, so the weather carries on across page changes. */
export function Sky() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const engine = useRef<Engine | null>(null);
  const path = usePathname();

  useEffect(() => {
    let gone = false;
    import("@/sky/engine").then(({ createSky }) => {
      if (gone || !canvas.current) return;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let shown = "";
      try {
        engine.current = createSky(canvas.current, still, (km) => {
          const text = Math.round(km * 1000).toLocaleString("en-US");
          if (text !== shown && readout.current) readout.current.textContent = shown = text;
        });
        canvas.current.dataset.ready = "";
      } catch (error) {
        console.info("Sky disabled:", error);
      }
    });
    return () => {
      gone = true;
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    engine.current?.rescan();

    const enter = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.setAttribute("data-in", "");
        enter.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -14% 0px" },
    );
    document.querySelectorAll("[data-enter]").forEach((el) => enter.observe(el));

    // Words that light up as they are read, and the header's ink colour.
    const words = [...document.querySelectorAll<HTMLElement>("[data-words] span")];
    const inks = [...document.querySelectorAll<HTMLElement>("[data-ink]")];
    let raf = 0;
    const update = () => {
      raf = 0;
      if (words.length) {
        const box = words[0].closest("[data-words]")!.parentElement!.parentElement!.getBoundingClientRect();
        const progress = (innerHeight * 0.45 - box.top) / (box.height - innerHeight * 0.75);
        words.forEach((w, i) => w.toggleAttribute("data-on", progress > i / words.length));
      }
      const dark = inks.some((el) => { const r = el.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40; });
      document.documentElement.toggleAttribute("data-dark-ink", dark);
    };
    const onScroll = () => { raf ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      enter.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [path]);

  return (
    <>
      <canvas ref={canvas} className="sky" aria-hidden />
      <p className="altitude" aria-hidden><span ref={readout}>4,040</span> m</p>
    </>
  );
}
