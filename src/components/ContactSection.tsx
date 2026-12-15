"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { TurnstileWidget } from "@/components/TurnstileWidget";

interface ContactSectionProps {
  formspreeEndpoint?: string;
  formspreeMailEndpoint?: string;
  turnstileSiteKey?: string;
}

const MIN_SUBMIT_MS = 1500;

export function ContactSection({
  formspreeEndpoint = "",
  formspreeMailEndpoint = "",
  turnstileSiteKey = "",
}: ContactSectionProps) {
  const endpoint =
    formspreeEndpoint || process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";
  const mailEndpoint =
    formspreeMailEndpoint ||
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT_MAIL ||
    endpoint;
  const siteKey =
    turnstileSiteKey || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

  // Newsletter state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subGotcha, setSubGotcha] = useState("");
  const [subToken, setSubToken] = useState("");
  const [subResetKey, setSubResetKey] = useState(0);
  const [subStatus, setSubStatus] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");
  const [subError, setSubError] = useState("");
  const pageLoadedAt = useRef<number>(Date.now());

  // Contact modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactGotcha, setContactGotcha] = useState("");
  const [contactToken, setContactToken] = useState("");
  const [contactResetKey, setContactResetKey] = useState(0);
  const [contactStatus, setContactStatus] = useState<
    "idle" | "sending" | "done" | "error"
  >("idle");
  const [contactError, setContactError] = useState("");
  const modalOpenedAt = useRef<number>(0);

  useEffect(() => {
    if (!modalOpen) return;
    modalOpenedAt.current = Date.now();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    setSubError("");

    // Honeypot: silently succeed for bots
    if (subGotcha.trim()) {
      setSubStatus("done");
      return;
    }

    // Timing guard: block instant automated posts
    if (Date.now() - pageLoadedAt.current < MIN_SUBMIT_MS) {
      setSubStatus("done");
      return;
    }

    if (siteKey && !subToken) {
      setSubError("Please complete the verification check.");
      setSubStatus("error");
      return;
    }

    if (!email.trim()) return;
    setSubStatus("sending");

    try {
      if (mailEndpoint) {
        const res = await fetch(mailEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            form: "newsletter",
            firstName,
            lastName,
            email,
            _gotcha: subGotcha,
            ...(subToken ? { "cf-turnstile-response": subToken } : {}),
          }),
        });
        if (!res.ok) throw new Error("Failed");
      }
      setSubStatus("done");
      setFirstName("");
      setLastName("");
      setEmail("");
      setSubToken("");
      setSubResetKey((k) => k + 1);
    } catch {
      setSubError("Something went wrong. Please try again.");
      setSubStatus("error");
      setSubToken("");
      setSubResetKey((k) => k + 1);
    }
  }

  async function handleContact(e: FormEvent) {
    e.preventDefault();
    setContactError("");

    // Honeypot: silently succeed for bots
    if (contactGotcha.trim()) {
      setContactStatus("done");
      return;
    }

    // Timing guard: block instant automated posts
    if (Date.now() - modalOpenedAt.current < MIN_SUBMIT_MS) {
      setContactStatus("done");
      return;
    }

    if (siteKey && !contactToken) {
      setContactError("Please complete the verification check.");
      setContactStatus("error");
      return;
    }

    if (!contactEmail.trim() || !contactMessage.trim()) return;
    setContactStatus("sending");

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            form: "contact",
            name: contactName,
            email: contactEmail,
            subject: contactSubject,
            message: contactMessage,
            _gotcha: contactGotcha,
            ...(contactToken ? { "cf-turnstile-response": contactToken } : {}),
          }),
        });
        if (!res.ok) throw new Error("Failed");
      }
      setContactStatus("done");
      setContactName("");
      setContactEmail("");
      setContactSubject("");
      setContactMessage("");
      setContactToken("");
      setContactResetKey((k) => k + 1);
    } catch {
      setContactError("Could not send message. Please try again.");
      setContactStatus("error");
      setContactToken("");
      setContactResetKey((k) => k + 1);
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full min-h-[85vh] section-bg section-parallax flex items-center justify-center py-24 md:py-32 px-6"
      style={{
        backgroundImage: "url('/images/home/tommaso_sacconi_00_3333.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 w-full max-w-xl mx-auto text-center flex flex-col items-center">
        {/* Subscribe Block */}
        <h2 className="text-xl md:text-2xl font-normal tracking-[0.22em] uppercase text-white mb-4">
          SUBSCRIBE
        </h2>
        <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#dddcda] mb-8 max-w-md leading-relaxed">
          Sign up with your email address to receive news and updates
        </p>

        {subStatus === "done" ? (
          <p className="text-sm tracking-[0.18em] uppercase text-white py-8">
            Thank you for subscribing!
          </p>
        ) : (
          <form
            onSubmit={handleSubscribe}
            className="w-full max-w-[320px] flex flex-col gap-3"
          >
            {/* Honeypot field (hidden from real users) */}
            <div
              className="absolute -left-[9999px] opacity-0 pointer-events-none"
              aria-hidden="true"
            >
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={subGotcha}
                onChange={(e) => setSubGotcha(e.target.value)}
              />
            </div>

            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full bg-white text-[#111111] placeholder-[#777777] text-sm px-4 py-3 border-0 rounded-none focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full bg-white text-[#111111] placeholder-[#777777] text-sm px-4 py-3 border-0 rounded-none focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white text-[#111111] placeholder-[#777777] text-sm px-4 py-3 border-0 rounded-none focus:outline-none focus:ring-2 focus:ring-white/60"
            />

            {siteKey && (
              <div className="pt-1">
                <TurnstileWidget
                  siteKey={siteKey}
                  resetKey={subResetKey}
                  onVerify={(token) => {
                    setSubToken(token);
                    setSubError("");
                  }}
                  onExpire={() => setSubToken("")}
                />
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={subStatus === "sending"}
                className="inline-flex items-center justify-center border border-white/60 bg-black/50 text-white text-[0.75rem] tracking-[0.22em] uppercase px-8 py-3 hover:bg-white hover:text-[#0f0f0f] transition-colors cursor-pointer disabled:opacity-50"
              >
                {subStatus === "sending" ? "SENDING..." : "SIGN UP"}
              </button>
            </div>
            {subStatus === "error" && (
              <p className="text-xs text-red-300 mt-1">
                {subError || "Something went wrong. Please try again."}
              </p>
            )}
          </form>
        )}

        <p className="text-[0.7rem] tracking-[0.1em] text-[#cfcdca] mt-5">
          <Link
            href="/privacy"
            className="hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
          >
            We respect your privacy.
          </Link>
        </p>

        {/* Contact Us Block */}
        <div className="mt-16 flex flex-col items-center">
          <h2 className="text-xl md:text-2xl font-normal tracking-[0.22em] uppercase text-white mb-6">
            CONTACT US
          </h2>
          <button
            type="button"
            onClick={() => {
              setContactStatus("idle");
              setContactError("");
              setContactToken("");
              setContactResetKey((k) => k + 1);
              setModalOpen(true);
            }}
            className="grain-btn"
          >
            OPEN FORM
          </button>
        </div>
      </div>

      {/* Contact Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Contact Us"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg bg-[#141414] border border-white/15 p-8 md:p-10 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close contact form"
              className="absolute top-4 right-5 text-white/70 hover:text-white text-2xl leading-none cursor-pointer"
            >
              &times;
            </button>
            <h3 className="text-lg tracking-[0.22em] uppercase text-white mb-6">
              CONTACT US
            </h3>

            {contactStatus === "done" ? (
              <div className="py-6 text-center">
                <p className="text-sm tracking-[0.16em] uppercase text-white mb-6">
                  Thank you! Your message has been sent.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="grain-btn"
                >
                  CLOSE
                </button>
              </div>
            ) : (
              <form onSubmit={handleContact} className="flex flex-col gap-4">
                {/* Honeypot field (hidden from real users) */}
                <div
                  className="absolute -left-[9999px] opacity-0 pointer-events-none"
                  aria-hidden="true"
                >
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={contactGotcha}
                    onChange={(e) => setContactGotcha(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[0.7rem] tracking-[0.18em] uppercase text-[#b8b6b2] mb-1.5">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-white text-[#111111] text-sm px-3.5 py-2.5 border-0 rounded-none focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[0.7rem] tracking-[0.18em] uppercase text-[#b8b6b2] mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full bg-white text-[#111111] text-sm px-3.5 py-2.5 border-0 rounded-none focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[0.7rem] tracking-[0.18em] uppercase text-[#b8b6b2] mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full bg-white text-[#111111] text-sm px-3.5 py-2.5 border-0 rounded-none focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[0.7rem] tracking-[0.18em] uppercase text-[#b8b6b2] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full bg-white text-[#111111] text-sm px-3.5 py-2.5 border-0 rounded-none focus:outline-none resize-y"
                  />
                </div>

                {siteKey && (
                  <div className="pt-1">
                    <TurnstileWidget
                      siteKey={siteKey}
                      resetKey={contactResetKey}
                      onVerify={(token) => {
                        setContactToken(token);
                        setContactError("");
                      }}
                      onExpire={() => setContactToken("")}
                    />
                  </div>
                )}

                {contactStatus === "error" && (
                  <p className="text-xs text-red-300">
                    {contactError || "Could not send message. Please try again."}
                  </p>
                )}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={contactStatus === "sending"}
                    className="grain-btn w-full disabled:opacity-50"
                  >
                    {contactStatus === "sending" ? "SENDING..." : "SUBMIT"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
