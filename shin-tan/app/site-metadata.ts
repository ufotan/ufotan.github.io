import type { Metadata } from "next";
import { asset } from "./profile";

export function siteMetadata(metadataBase: URL | undefined): Metadata {
  return {
    metadataBase,
    title: { default: "Shin Tan — Software Engineer", template: "%s · Shin Tan" },
    description: "Shin Tan studies computer science and physics at UBC and works on FPGA compilers as a software engineering intern at Altera.",
    icons: { icon: asset("/favicon.svg") },
    openGraph: {
      title: "Shin Tan — Software Engineer",
      type: "website",
      images: [{ url: asset("/shin-tan.jpg"), width: 1200, height: 630, alt: "Shin Tan, software engineer" }],
    },
  };
}
