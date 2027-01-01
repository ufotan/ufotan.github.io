import { siteMetadata } from "../../app/site-metadata";
import { Analytics } from "../analytics";
import { articles } from "../content";
import { websiteId } from "../tracking-config";
import "../../app/globals.css";

const site = new URL(process.env.PAGES_ORIGIN!);
export const metadata = siteMetadata(site);

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        {websiteId && (
          <Analytics
            websiteId={websiteId}
            origin={site.origin}
            paths={["/", ...Array.from(articles.keys(), (slug) => `/writing/${slug}`)]}
          />
        )}
      </body>
    </html>
  );
}
