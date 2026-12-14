import type { Metadata } from "next";
import { SITE_LINKS } from "@/data/site";

export const metadata: Metadata = {
  title: "ABOUT — GRAIN",
  description:
    "About GRAIN, a feature documentary by Alex Contell and Tommaso Sacconi celebrating analog photography.",
};

export default function AboutPage() {
  return (
    <section
      className="relative w-full min-h-[calc(100vh-111px)] section-bg flex items-center justify-center px-6 py-16 md:py-24"
      style={{
        backgroundImage: "url('/images/about/grainthemovie_09.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 w-full max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
        {/* Left: B&W Double-Exposure Portrait */}
        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="p-2 border border-white/25 bg-black/40 max-w-[380px] w-full">
            <img
              src="/images/about/grainthemovie_00.jpg"
              alt="GRAIN — Alex Contell & Tommaso Sacconi"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Right: 4 Uppercase Paragraphs */}
        <div className="md:col-span-7 flex flex-col gap-5 text-left">
          <p className="text-sm sm:text-[0.95rem] font-normal tracking-[0.11em] uppercase leading-[1.75] text-[#ebe9e6]">
            We&apos;ve spent a lot of time and money photographing in analog.
            And we began to question why. Why were we opting for the most
            expensive, complex way of approaching photography? Why were we
            choosing to forego the benefits of digital to use old technology
            that is all too vulnerable to human error? What&apos;s the point?
            Doesn&apos;t it all end up on Instagram anyway?
          </p>
          <p className="text-sm sm:text-[0.95rem] font-normal tracking-[0.11em] uppercase leading-[1.75] text-[#ebe9e6]">
            As we considered this, we realized that there must be others
            dwelling on this same conflict. We were compelled to understand the
            bigger picture, to hear how other photographers have remained
            committed to analog even with its challenging intricacies. The seed
            was planted. And a film was born.
          </p>
          <p className="text-sm sm:text-[0.95rem] font-normal tracking-[0.11em] uppercase leading-[1.75] text-[#ebe9e6]">
            We&apos;ve gathered different points of view from established
            photographers and art institutions, and told their stories through a
            combination of cinema verite and cinematic shots.
          </p>
          <p className="text-sm sm:text-[0.95rem] font-normal tracking-[0.11em] uppercase leading-[1.75] text-[#ebe9e6]">
            <a
              href={SITE_LINKS.imdb}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold grain-link"
            >
              Grain
            </a>{" "}
            is a feature film by{" "}
            <a
              href={SITE_LINKS.alexContell}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold grain-link"
            >
              Alex Contell
            </a>{" "}
            and{" "}
            <a
              href={SITE_LINKS.tommasoSacconi}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold grain-link"
            >
              Tommaso Sacconi
            </a>{" "}
            that celebrates analog photography by showing its ups and downs in
            real-world scenarios and tells the story of artistic commitment,
            discovery and romance.
          </p>
        </div>
      </div>
    </section>
  );
}
