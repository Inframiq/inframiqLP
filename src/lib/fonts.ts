import { Geist, Geist_Mono, Inter } from "next/font/google";

// Design system v9: Geist carries display and body, Geist Mono carries
// labels, statuses, timestamps and data. Self-hosted by next/font.
export const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

// LEGACY - still imported by the pre-redesign pages. Remove in phase 4.
export const inter = Inter({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });
