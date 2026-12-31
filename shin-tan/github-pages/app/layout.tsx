import { siteMetadata } from "../../app/site-metadata";
import "../../app/globals.css";

export const metadata = siteMetadata(new URL(process.env.PAGES_ORIGIN!));

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
