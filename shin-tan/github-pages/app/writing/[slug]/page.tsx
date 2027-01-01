import { notFound } from "next/navigation";
import { articleMetadata, Reader } from "../../../../app/reader";
import { articles } from "../../../content";
import { websiteId } from "../../../tracking-config";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from(articles.keys(), (slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return articleMetadata(articles.get((await params).slug) ?? notFound());
}

export default async function ArticlePage({ params }: Props) {
  return <Reader post={articles.get((await params).slug) ?? notFound()} showPrivacy={!!websiteId} />;
}
