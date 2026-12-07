import { Geist, Geist_Mono } from "next/font/google";

// Design system v9: Geist carries display and body, Geist Mono carries
// labels, statuses, timestamps and data. Self-hosted by next/font.
export const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
