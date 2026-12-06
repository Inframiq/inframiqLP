"use client";

// The entry splash was removed in the redesign (approved 2026-12-07). This
// passthrough stays only because pre-redesign pages still call
// useEntryRevealed(); delete it with them in phase 4.
export function useEntryRevealed() {
  return true;
}

export default function EntryLoaderProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
