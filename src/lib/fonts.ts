import { Geist_Mono, Red_Hat_Display, Red_Hat_Text } from "next/font/google";

// Red Hat Display carries headlines (its round, geometric letters echo the
// iq mark), Red Hat Text carries body copy, Geist Mono carries the few data
// labels, statuses and timestamps. Self-hosted by next/font.
export const display = Red_Hat_Display({ subsets: ["latin"], variable: "--font-rh-display", display: "swap" });
export const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-rh-text", display: "swap" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
