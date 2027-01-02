import type { Metadata } from "next";
import { asset, profile } from "./profile";

export function siteMetadata(metadataBase: URL | undefined): Metadata {
  const title = `${profile.name} — ${profile.headline}`;
  return {
    metadataBase,
    title: { default: title, template: `%s · ${profile.name}` },
    description: profile.description,
    icons: { icon: asset("/favicon.svg") },
    openGraph: {
      title,
      type: "website",
      images: [{ url: asset("/shin-tan.jpg"), width: 1200, height: 630, alt: title }],
    },
  };
}
