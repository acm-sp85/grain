import {
  FEATURED_INSTITUTIONS,
  FEATURED_PHOTOGRAPHERS,
  PRODUCERS,
  SITE_LINKS,
  STREAMING_PLATFORMS,
} from "@/data/site";
import { TrailerSection } from "@/components/TrailerSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="w-full overflow-hidden">
      {/* 1. HERO */}
      <section
        id="film-photography-documentary"
        className="relative w-full min-h-[calc(100vh-111px)] section-bg section-parallax flex flex-col items-center justify-center px-6"
        style={{
          backgroundImage:
            "url('/images/home/teaser-copy-01.00_01_55_04.still001.jpg')",
        }}
      >
        <div className="relative z-10 w-full max-w-[780px] mx-auto flex flex-col items-center justify-center -mt-6">
          <img
            src="/images/home/grain_grainthemovie.png"
            alt="GRAIN — Analog Renaissance"
            className="w-full max-w-[640px] h-auto object-contain select-none"
          />
        </div>

        {/* Bottom scroll chevron */}
        <a
          href="#trailer"
          aria-label="Scroll to trailer"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/80 hover:text-white transition-transform hover:translate-y-1 p-2"
        >
          <svg
            width="28"
            height="16"
            viewBox="0 0 28 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="2 2 14 14 26 2" />
          </svg>
        </a>
      </section>

      {/* 2. TRAILER */}
      <TrailerSection />

      {/* 3. DIRECTORS */}
      <section
        id="directors"
        className="relative w-full min-h-[80vh] section-bg section-parallax flex items-center justify-center px-6 py-28 md:py-36"
        style={{
          backgroundImage: "url('/images/home/grainthemovie_08.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xl sm:text-2xl md:text-[2rem] font-normal tracking-[0.14em] uppercase leading-[1.6] text-white">
            GRAIN IS A DOCUMENTARY BY{" "}
            <a
              href={SITE_LINKS.alexContell}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold grain-link"
            >
              ALEX CONTELL
            </a>{" "}
            AND{" "}
            <a
              href={SITE_LINKS.tommasoSacconi}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold grain-link"
            >
              TOMMASO SACCONI
            </a>{" "}
            THAT EXPLORES THE STORIES OF THOSE COMMITTED TO USING FILM IN MODERN
            DAY PHOTOGRAPHY
          </p>
        </div>
      </section>

      {/* 4. WORLD PREMIERE */}
      <section
        id="worldpremiere"
        className="relative w-full min-h-[85vh] section-bg section-parallax flex items-center justify-center px-6 py-28 md:py-36"
        style={{
          backgroundImage: "url('/images/home/grainthemovie_01.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/35" />

        {/* DOC NYC Laurel top-left */}
        <a
          href={SITE_LINKS.docNyc}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-10 left-6 md:top-16 md:left-16 z-10 hover:opacity-80 transition-opacity"
        >
          <img
            src="/images/home/laureal---sito.png"
            alt="DOC NYC Official Selection"
            className="w-[150px] md:w-[220px] h-auto object-contain"
          />
        </a>

        <div className="relative z-10 max-w-3xl mx-auto text-center pt-20 md:pt-0">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.18em] uppercase text-white mb-6">
            WORLD PREMIERE
          </h2>
          <p className="text-lg sm:text-xl md:text-[1.6rem] font-normal tracking-[0.12em] uppercase leading-[1.65] text-white">
            THE DOCUMENTARY GRAIN PREMIERED AT THE{" "}
            <a
              href={SITE_LINKS.docNyc}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold grain-link"
            >
              DOC NYC
            </a>{" "}
            FESTIVAL ON NOVEMBER 2021 WITH THREE SCREENINGS AT THE{" "}
            <a
              href={SITE_LINKS.docNyc}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold grain-link"
            >
              IFC CENTER
            </a>{" "}
            AND AT THE{" "}
            <strong className="font-bold">CINÉPOLIS CHELSEA</strong>.
          </p>
        </div>
      </section>

      {/* 5. SYNOPSIS */}
      <section
        id="synopsis"
        className="relative w-full min-h-[85vh] section-bg section-parallax flex items-center justify-center px-6 py-28 md:py-36"
        style={{
          backgroundImage: "url('/images/home/t_sacconi_error_bw_7.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col gap-7">
          <p className="text-base sm:text-lg md:text-[1.35rem] font-normal tracking-[0.1em] uppercase leading-[1.7] text-white">
            TODAY, THE ART WORLD AND BEYOND IS OBSESSED WITH SHOOTING ANALOG.
          </p>
          <p className="text-base sm:text-lg md:text-[1.35rem] font-normal tracking-[0.1em] uppercase leading-[1.7] text-white">
            WHETHER IT&apos;S A FASHION HOUSE SEEKING TO BRING A NEW EDGE TO
            THEIR CREATIVE WORK, AN AMATEUR PERUSING EBAY FOR THE PERFECT
            VINTAGE POLAROID, OR AN INFLUENCER ATTEMPTING TO CAPTURE A
            COMFORTING RETRO AESTHETIC ON SOCIAL MEDIA, ANALOG PHOTOGRAPHY HAS
            PIQUED THE INTEREST OF PEOPLE EVERYWHERE.
          </p>
          <p className="text-base sm:text-lg md:text-[1.35rem] font-normal tracking-[0.1em] uppercase leading-[1.7] text-white">
            IS THIS RESURGENCE A BACKLASH AGAINST DIGITAL PHOTOGRAPHY? IS IT
            JUST A TREND PERPETUATED BY OUR DESIRE FOR AUTHENTICITY IN AN
            INCREASINGLY SUPERFICIAL WORLD? OR IS IT SOMETHING ELSE ENTIRELY?
          </p>
        </div>
      </section>

      {/* 6. WATCH NOW */}
      <section
        id="new-page"
        className="relative w-full min-h-[80vh] section-bg section-parallax flex items-center justify-center px-6 py-28 md:py-36"
        style={{
          backgroundImage:
            "url('/images/home/06_-analog-photographers---manhattan-ny._.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/38" />
        <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.22em] uppercase text-white mb-14">
            WATCH NOW!
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 items-center justify-items-center">
            {STREAMING_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch GRAIN on ${platform.name}`}
                className="flex items-center justify-center w-full max-w-[190px] transition-transform duration-200 hover:scale-105 hover:opacity-85"
              >
                <img
                  src={platform.logo}
                  alt={platform.name}
                  className="w-full h-auto max-h-[80px] object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FEATURING */}
      <section
        id="feauturing"
        className="relative w-full min-h-[90vh] section-bg section-parallax flex items-center justify-center px-6 py-28 md:py-36"
        style={{
          backgroundImage: "url('/images/home/grainthemovie_07.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl font-normal tracking-[0.24em] uppercase text-white mb-10">
            FEATURING
          </h2>

          {/* Photographers */}
          <ul className="flex flex-col gap-2.5 mb-12">
            {FEATURED_PHOTOGRAPHERS.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base md:text-[1.05rem] font-bold tracking-[0.14em] uppercase grain-link"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Darkrooms / Labs / Institutions */}
          <ul className="flex flex-col gap-3">
            {FEATURED_INSTITUTIONS.map((inst) => (
              <li
                key={inst.name}
                className="text-xs sm:text-sm md:text-[0.95rem] tracking-[0.12em] uppercase text-[#e6e4e0] leading-relaxed"
              >
                {inst.person && (
                  <span className="font-normal mr-2.5">{inst.person}</span>
                )}
                <a
                  href={inst.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold grain-link"
                >
                  {inst.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. PRODUCED BY */}
      <section
        id="producers"
        className="relative w-full min-h-[75vh] section-bg section-parallax flex flex-col items-center justify-center px-6 py-28 md:py-36"
        style={{
          backgroundImage: "url('/images/home/grainthemovie_03.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center justify-between gap-16">
          <img
            src="/images/home/unnamed.png"
            alt="Produced By"
            className="w-full max-w-[320px] h-auto object-contain"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-center justify-items-center w-full">
            {PRODUCERS.map((prod) => (
              <a
                key={prod.name}
                href={prod.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={prod.name}
                className="flex items-center justify-center w-full max-w-[200px] transition-transform duration-200 hover:scale-105 hover:opacity-85"
              >
                <img
                  src={prod.logo}
                  alt={prod.name}
                  className="w-full h-auto max-h-[90px] object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SUBSCRIBE & CONTACT US */}
      <ContactSection
        formspreeEndpoint={
          process.env.FORMSPREE_ENDPOINT ||
          process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
          ""
        }
        formspreeMailEndpoint={
          process.env.FORMSPREE_ENDPOINT_MAIL ||
          process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT_MAIL ||
          ""
        }
        turnstileSiteKey={
          process.env.TURNSTILE_SITE_KEY ||
          process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
          ""
        }
      />
    </div>
  );
}
