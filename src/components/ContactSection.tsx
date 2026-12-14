"use client";

import { FormEvent, useEffect, useState } from "react";

interface ContactSectionProps {
  formspreeEndpoint?: string;
  formspreeMailEndpoint?: string;
}

export function ContactSection({
  formspreeEndpoint = "",
  formspreeMailEndpoint = "",
}: ContactSectionProps) {
  const endpoint =
    formspreeEndpoint || process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "";
  const mailEndpoint =
    formspreeMailEndpoint ||
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT_MAIL ||
    "";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const [modalOpen, setModalOpen] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    if (!modalOpen) return;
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
    if (!email.trim()) return;
    setSubStatus("sending");

    try {
      if (mailEndpoint) {
        const res = await fetch(mailEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            form: "newsletter",
            firstName,
            lastName,
            email,
          }),
        });
        if (!res.ok) throw new Error("Failed");
      }
      setSubStatus("done");
      setFirstName("");
      setLastName("");
      setEmail("");
    } catch {
      setSubStatus("error");
    }
  }

  async function handleContact(e: FormEvent) {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) return;
    setContactStatus("sending");

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            form: "contact",
            name: contactName,
            email: contactEmail,
            subject: contactSubject,
            message: contactMessage,
          }),
        });
        if (!res.ok) throw new Error("Failed");
      }
      setContactStatus("done");
      setContactName("");
      setContactEmail("");
      setContactSubject("");
      setContactMessage("");
    } catch {
      setContactStatus("error");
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
          <form onSubmit={handleSubscribe} className="w-full max-w-[300px] flex flex-col gap-3">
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
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        )}

        <p className="text-[0.7rem] tracking-[0.1em] text-[#cfcdca] mt-5">
          We respect your privacy.
        </p>

        {/* Contact Us Block */}
        <div className="mt-16 flex flex-col items-center">
          <button
            type="button"
            onClick={() => {
              setContactStatus("idle");
              setModalOpen(true);
            }}
            className="grain-btn"
          >
            CONTACT US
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
                {contactStatus === "error" && (
                  <p className="text-xs text-red-300">
                    Could not send message. Please try again.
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
