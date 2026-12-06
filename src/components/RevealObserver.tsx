"use client";

import { useEffect } from "react";

// One observer for the whole site: any element with [data-reveal] gets
// data-inview once it scrolls into view, which un-pauses the CSS reveal
// keyframes inside it (see the reveal system in globals.css). Watches for
// nodes added later (route changes, client islands) with a MutationObserver.
export default function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-inview", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    const scan = (root: ParentNode) => {
      root.querySelectorAll?.("[data-reveal]:not([data-inview])").forEach((el) => io.observe(el));
    };
    scan(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches("[data-reveal]:not([data-inview])")) io.observe(n);
          scan(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
