import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PRIVACY POLICY — GRAIN",
  description:
    "Privacy policy for GRAIN — Analog Renaissance (grainthemovie.com).",
};

export default function PrivacyPage() {
  return (
    <section className="w-full min-h-[calc(100vh-111px)] bg-[#0f0f0f] px-6 md:px-12 py-16 md:py-24">
      <div className="w-full max-w-[720px] mx-auto text-[#dddcda]">
        <Link
          href="/"
          className="inline-block text-[0.72rem] tracking-[0.22em] uppercase text-[#9a9894] hover:text-white transition-colors mb-8"
        >
          &larr; Home
        </Link>

        <h1 className="text-2xl md:text-3xl font-normal tracking-[0.2em] uppercase text-white mb-10">
          Privacy Policy
        </h1>

        <div className="flex flex-col gap-6 text-sm md:text-[0.95rem] leading-[1.8] tracking-[0.03em]">
          <p>
            This privacy policy explains how{" "}
            <strong className="text-white font-semibold">
              grainthemovie.com
            </strong>{" "}
            handles information submitted through this website.
          </p>

          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase text-white font-semibold mb-2">
              Newsletter &amp; Contact Forms
            </h2>
            <p>
              When you subscribe to our mailing list or send a message through
              the contact form, we collect the information you choose to enter
              (such as your name, email address, subject, and message). These
              submissions are processed via{" "}
              <a
                href="https://formspree.io/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-white/40 hover:decoration-white text-white"
              >
                Formspree
              </a>{" "}
              solely to respond to your inquiry or share updates about{" "}
              <em>GRAIN</em>. We do not sell or rent your personal information.
            </p>
          </div>

          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase text-white font-semibold mb-2">
              Spam Protection (Cloudflare Turnstile)
            </h2>
            <p>
              This website uses Cloudflare Turnstile in invisible mode to
              protect its forms from automated spam and abuse. Use of
              Cloudflare Turnstile is governed by Cloudflare&apos;s{" "}
              <a
                href="https://www.cloudflare.com/turnstile-privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-white/40 hover:decoration-white text-white"
              >
                Turnstile Privacy Addendum
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase text-white font-semibold mb-2">
              Embedded Media
            </h2>
            <p>
              The trailer section embeds video from YouTube, which may set
              cookies or collect usage data according to Google&apos;s privacy
              policy when loaded or played.
            </p>
          </div>

          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase text-white font-semibold mb-2">
              Contact
            </h2>
            <p>
              If you would like your email address or message removed, please
              reach out using the{" "}
              <Link
                href="/#contact"
                className="underline underline-offset-4 decoration-white/40 hover:decoration-white text-white"
              >
                contact form
              </Link>{" "}
              on our homepage.
            </p>
          </div>

          <p className="text-xs tracking-[0.12em] uppercase text-[#8f8d89] pt-4">
            Last updated: December 2026
          </p>
        </div>
      </div>
    </section>
  );
}
