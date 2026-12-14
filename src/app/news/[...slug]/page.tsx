import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import newsItems from "@/data/news.json";

interface NewsLink {
  text: string;
  href: string;
}

interface NewsParagraph {
  tag: string;
  text: string;
  links: NewsLink[];
}

interface NewsItem {
  slug: string;
  fullUrl: string;
  title: string;
  publishDate: string;
  heroImage: string;
  images: string[];
  paragraphs: NewsParagraph[];
  buttons: { label: string; href: string }[];
}

const items = newsItems as NewsItem[];

function formatDate(iso: string) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00Z");
  return d
    .toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    })
    .toUpperCase();
}

function renderLinkedText(text: string, links: NewsLink[]) {
  if (!links || links.length === 0) return text;

  const parts: React.ReactNode[] = [];
  let remaining = text;
  let keyIdx = 0;

  for (const lk of links) {
    if (!lk.text || !lk.href) continue;
    const idx = remaining.indexOf(lk.text);
    if (idx === -1) continue;
    if (idx > 0) {
      parts.push(remaining.slice(0, idx));
    }
    const safeHref = lk.href.startsWith("http") ? lk.href : `https://www.grainthemovie.com${lk.href}`;
    parts.push(
      <a
        key={keyIdx++}
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 decoration-white/40 hover:decoration-white font-semibold text-white transition-colors"
      >
        {lk.text}
      </a>
    );
    remaining = remaining.slice(idx + lk.text.length);
  }
  if (remaining) parts.push(remaining);
  return parts;
}

export function generateStaticParams() {
  return items.map((item) => ({
    slug: item.slug.split("/"),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = slug.join("/");
  const item = items.find((i) => i.slug === key);
  if (!item) return { title: "NEWS — GRAIN" };
  return {
    title: `${item.title} — GRAIN`,
    description: item.paragraphs[1]?.text || item.title,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const key = slug.join("/");
  const index = items.findIndex((i) => i.slug === key);
  if (index === -1) notFound();

  const item = items[index];
  const prevItem = index > 0 ? items[index - 1] : null;
  const nextItem = index < items.length - 1 ? items[index + 1] : null;

  const displayImage = item.images?.[0] || item.heroImage;

  return (
    <article className="w-full min-h-[calc(100vh-111px)] bg-[#0f0f0f] px-6 md:px-12 py-12 md:py-16">
      <div className="w-full max-w-[1200px] mx-auto">
        {/* Back link */}
        <Link
          href="/news"
          className="inline-block text-[0.72rem] tracking-[0.22em] uppercase text-[#9a9894] hover:text-white transition-colors mb-8"
        >
          &larr; All News
        </Link>

        {/* Left-aligned editorial column (~62% width on desktop) */}
        <div className="max-w-[720px]">
          <p className="text-[0.72rem] tracking-[0.18em] uppercase text-[#8f8d89] mb-3">
            {formatDate(item.publishDate)} &nbsp;&middot;&nbsp; SACCONI CONTELL
          </p>
          <h1 className="text-3xl md:text-[2.5rem] font-semibold text-white tracking-[0.02em] leading-tight mb-8">
            {item.title}
          </h1>

          {/* Primary Article Image */}
          {displayImage && (
            <div className="w-full bg-black mb-10 flex items-center justify-center overflow-hidden">
              <img
                src={displayImage}
                alt={item.title}
                className="w-full h-auto max-h-[600px] object-contain"
              />
            </div>
          )}

          {/* Body Paragraphs */}
          <div className="flex flex-col gap-5 text-[#e4e2df]">
            {item.paragraphs.map((p, i) => {
              const isHeading =
                i === 0 ||
                p.text.endsWith(":") ||
                p.text.length < 48;
              return (
                <p
                  key={i}
                  className={
                    isHeading
                      ? "text-sm md:text-[0.95rem] font-semibold tracking-[0.14em] uppercase text-white pt-2"
                      : "text-sm md:text-[0.95rem] font-normal tracking-[0.08em] uppercase leading-[1.75] text-[#dddcda]"
                  }
                >
                  {renderLinkedText(p.text, p.links)}
                </p>
              );
            })}
          </div>

          {/* Action Buttons */}
          {item.buttons && item.buttons.length > 0 && (
            <div className="flex flex-wrap gap-4 mt-10">
              {item.buttons.map((b, i) => (
                <a
                  key={i}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grain-btn"
                >
                  {b.label}
                </a>
              ))}
            </div>
          )}

          {/* Additional Images */}
          {item.images && item.images.length > 1 && (
            <div className="mt-10 flex flex-col gap-6">
              {item.images.slice(1).map((img, i) => (
                <div key={i} className="w-full bg-black overflow-hidden">
                  <img
                    src={img}
                    alt={`${item.title} — ${i + 2}`}
                    className="w-full h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Prev / Next Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex items-center justify-between gap-6">
          <div>
            {prevItem && (
              <Link
                href={prevItem.fullUrl}
                className="group flex flex-col items-start"
              >
                <span className="text-[0.68rem] tracking-[0.2em] uppercase text-[#8f8d89] mb-1">
                  &lsaquo; Previous
                </span>
                <span className="text-sm md:text-base font-medium text-white group-hover:opacity-75 transition-opacity">
                  {prevItem.title}
                </span>
              </Link>
            )}
          </div>
          <div className="text-right">
            {nextItem && (
              <Link
                href={nextItem.fullUrl}
                className="group flex flex-col items-end"
              >
                <span className="text-[0.68rem] tracking-[0.2em] uppercase text-[#8f8d89] mb-1">
                  Next &rsaquo;
                </span>
                <span className="text-sm md:text-base font-medium text-white group-hover:opacity-75 transition-opacity">
                  {nextItem.title}
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
