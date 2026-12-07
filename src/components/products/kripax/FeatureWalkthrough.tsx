"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// KripaX features with their screenshots. At lg+ (JS on, motion allowed) the
// text scrolls normally while one sticky frame on the right shows the image
// for the feature nearest the viewport centre. Everywhere else - phones,
// reduced motion, no JS - each feature carries its own image inline, so
// nothing is hidden behind the swap. The switch is pure CSS (.walk-* in
// globals.css); this component only tracks which feature is active.

export interface WalkItem {
  id: string;
  title: string;
  body: string;
  image: { src: string; width: number; height: number; alt: string };
}

export default function FeatureWalkthrough({ items, caption }: { items: WalkItem[]; caption: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="walk">
      <ol className="border-t border-rule">
        {items.map((it, i) => (
          <li
            key={it.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className="walk-item border-b border-rule py-10"
          >
            <span className="font-mono text-[11.5px] text-mute">{`0${i + 1}`}</span>
            <h3 className="t-display-md mt-4 text-ink">{it.title}</h3>
            <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-graphite md:text-[17px]">{it.body}</p>
            <figure className="walk-inline mt-8">
              <div className="rounded-[16px] bg-paper-2 p-4 sm:p-6">
                <Image
                  src={it.image.src}
                  alt={it.image.alt}
                  width={it.image.width}
                  height={it.image.height}
                  sizes="(min-width: 768px) 640px, 92vw"
                  className="mx-auto h-auto w-full max-w-[640px]"
                />
              </div>
              <figcaption className="t-eyebrow mt-3 text-mute">{caption}</figcaption>
            </figure>
          </li>
        ))}
      </ol>

      <div className="walk-sticky">
        <figure className="sticky top-[calc(var(--nav-h)+48px)]" data-active={items[active]?.id}>
          <div className="relative grid h-[min(560px,68vh)] place-items-center overflow-hidden rounded-[18px] bg-paper-2 p-10">
            <div aria-hidden className="dot-grid-fine absolute inset-0" />
            {items.map((it, i) => (
              <Image
                key={it.id}
                src={it.image.src}
                alt={active === i ? it.image.alt : ""}
                aria-hidden={active !== i}
                width={it.image.width}
                height={it.image.height}
                sizes="640px"
                className={`absolute max-h-[80%] w-auto max-w-[86%] object-contain drop-shadow-[0_24px_40px_rgba(14,20,36,0.14)] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <figcaption className="t-eyebrow mt-3 text-mute">{caption}</figcaption>
        </figure>
      </div>
    </div>
  );
}
