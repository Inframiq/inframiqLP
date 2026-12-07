import type { Metadata } from "next";

/** The metadata block every route exports, in the shape the existing route
 *  files use: title, description, canonical, Open Graph and Twitter. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} - Inframiq`, description, url: path, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: `${title} - Inframiq`, description, images: ["/opengraph-image"] },
  };
}
