import type { ReactNode } from "react";

export default function BrowserFrame({
  url,
  children,
  className = "",
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[14px] bg-white ring-1 ring-rule shadow-[0_40px_80px_-40px_rgba(14,20,36,0.35),0_12px_24px_-16px_rgba(14,20,36,0.18)] ${className}`}
    >
      <div className="flex h-9 items-center gap-3 border-b border-rule px-4">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#dfe2e8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#dfe2e8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#dfe2e8]" />
        </span>
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-paper px-3 py-0.5 font-mono text-[11px] text-mute">{url}</span>
        <span className="w-[42px]" aria-hidden />
      </div>
      {children}
    </div>
  );
}
