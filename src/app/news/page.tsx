import type { Metadata } from "next";
import Link from "next/link";
import newsItems from "@/data/news.json";

export const metadata: Metadata = {
  title: "NEWS — GRAIN",
  description:
    "Festival screenings, awards, and streaming announcements for GRAIN — Analog Renaissance.",
};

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

export default function NewsPage() {
  return (
    <section className="w-full min-h-[calc(100vh-111px)] bg-[#0f0f0f] px-6 md:px-12 py-12 md:py-16">
      <div className="w-full max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {newsItems.map((item) => (
          <Link
            key={item.slug}
            href={item.fullUrl}
            className="group flex flex-col items-center text-center"
          >
            {/* 3:2 Black Thumbnail Box */}
            <div className="w-full aspect-[3/2] bg-black overflow-hidden flex items-center justify-center mb-4">
              {item.heroImage ? (
                <img
                  src={item.heroImage}
                  alt={item.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="text-white/40 tracking-[0.2em] uppercase text-xs">
                  GRAIN
                </span>
              )}
            </div>

            {/* Title */}
            <h2 className="text-base md:text-[1.05rem] font-semibold text-white tracking-[0.04em] group-hover:opacity-75 transition-opacity mb-1.5">
              {item.title}
            </h2>

            {/* Meta */}
            <p className="text-[0.68rem] tracking-[0.18em] uppercase text-[#8f8d89]">
              {formatDate(item.publishDate)} &nbsp;&middot;&nbsp; SACCONI CONTELL
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
