"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { PROFILE } from "@/data/portfolio";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
const WEB3FORMS_HCAPTCHA_SITEKEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY ?? "";

function SocialIcon({ label }: { label: string }) {
  switch (label.toLowerCase()) {
    case "github":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
        </svg>
      );
    case "hugging face":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
          <path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2" />
        </svg>
      );
    case "ollama":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8.5 7.5 7 3.5c1.5.5 2.5 1.8 2.8 3.2" />
          <path d="M15.5 7.5 17 3.5c-1.5.5-2.5 1.8-2.8 3.2" />
          <rect x="6" y="7" width="12" height="12" rx="5.5" />
          <circle cx="9.7" cy="12.2" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.3" cy="12.2" r="0.9" fill="currentColor" stroke="none" />
          <path d="M10.5 15.2c.9.7 2.1.7 3 0" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.64c0-1.35-.02-3.08-1.88-3.08-1.88 0-2.17 1.47-2.17 2.98V21h-4V9Z" />
        </svg>
      );
    case "x":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.24 2H21.5l-7.12 8.14L22.75 22h-6.56l-5.14-6.72L5.17 22H1.9l7.61-8.7L1.5 2h6.73l4.64 6.13L18.24 2Zm-1.15 18h1.8L7.24 3.9H5.3L17.09 20Z" />
        </svg>
      );
    default:
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<HCaptcha>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [compactCaptcha, setCompactCaptcha] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 440px)");
    const sync = () => setCompactCaptcha(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setFeedback("Please fill out your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY || !WEB3FORMS_HCAPTCHA_SITEKEY) {
      setStatus("error");
      setFeedback(`Contact form is temporarily unavailable. Please email ${PROFILE.email}.`);
      return;
    }

    if (!captchaToken) {
      setStatus("error");
      setFeedback("Please complete the captcha verification before sending.");
      return;
    }

    setStatus("sending");
    setFeedback(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New portfolio message from ${trimmedName}`,
          from_name: "ck0xDev Portfolio",
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          botcheck,
          "h-captcha-response": captchaToken,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatus("sent");
        setFeedback("Message sent — thank you for reaching out. I will get back to you soon.");
        setName("");
        setEmail("");
        setMessage("");
        setBotcheck(false);
      } else {
        setStatus("error");
        setFeedback(
          data.message || `Could not send message right now. Please email ${PROFILE.email} directly.`
        );
      }
    } catch {
      setStatus("error");
      setFeedback(`Network error while sending. Please try again or email ${PROFILE.email}.`);
    } finally {
      window.clearTimeout(timeoutId);
      setCaptchaToken(null);
      captchaRef.current?.resetCaptcha();
    }
  }

  const isSending = status === "sending";

  return (
    <div className="flex flex-col gap-5">
      <div data-reveal className="w-full">
        <h2 className="text-3xl font-semibold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
          Contact
        </h2>
        <p className="mt-2.5 w-full text-sm leading-relaxed text-muted sm:text-base">
          Want to work with us? or want to take your business online!, fill up
          this form and connect with us!
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: email, social column */}
        <div data-reveal className="lg:col-span-5">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] text-muted">Direct email</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-lg font-medium tracking-tight text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 ease-out hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-[11px] text-foreground transition-colors duration-150 ease-out hover:border-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
                <span aria-live="polite" className="sr-only">
                  {copied ? `Copied ${PROFILE.email} to clipboard` : ""}
                </span>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] text-muted">Elsewhere</p>
              <ul className="mt-2 flex flex-col gap-1.5">
                {PROFILE.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-border-strong/70 bg-surface/50 px-3.5 py-2 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:border-foreground hover:bg-surface active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="text-neutral-600 transition-colors duration-150 group-hover:text-foreground">
                          <SocialIcon label={social.label} />
                        </span>
                        <span>
                          {social.label}
                          <span className="sr-only"> (opens in new tab)</span>
                        </span>
                      </span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-muted transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Redesigned Web3Forms Contact Form */}
        <form
          data-reveal
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_16px_40px_rgba(0,0,0,0.04)] sm:p-7 lg:col-span-7"
        >
          {/* Honeypot spam protection for Web3Forms */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            className="hidden"
          />

          <div className="space-y-4">
            <div className="border-b border-border pb-3.5">
              <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                Send a message
              </h3>
              <p className="mt-0.5 text-xs text-muted sm:text-sm">
                Share a few details about your project and I&apos;ll reply to your inbox.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  aria-invalid={status === "error" && !name.trim() ? true : undefined}
                  aria-describedby={feedback ? "contact-feedback" : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== "idle") {
                      setStatus("idle");
                      setFeedback(null);
                    }
                  }}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-border-strong bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-neutral-500 transition-colors duration-150 ease-out hover:border-foreground/70 focus:border-foreground focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  aria-invalid={
                    status === "error" &&
                    (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
                      ? true
                      : undefined
                  }
                  aria-describedby={feedback ? "contact-feedback" : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") {
                      setStatus("idle");
                      setFeedback(null);
                    }
                  }}
                  placeholder="Your email address"
                  className="mt-2 w-full rounded-xl border border-border-strong bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-neutral-500 transition-colors duration-150 ease-out hover:border-foreground/70 focus:border-foreground focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-neutral-700"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                maxLength={5000}
                aria-invalid={status === "error" && !message.trim() ? true : undefined}
                aria-describedby={feedback ? "contact-feedback" : undefined}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status !== "idle") {
                    setStatus("idle");
                    setFeedback(null);
                  }
                }}
                placeholder="Write your message here…"
                className="mt-2 w-full resize-y rounded-xl border border-border-strong bg-background/80 px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-neutral-500 transition-colors duration-150 ease-out hover:border-foreground/70 focus:border-foreground focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>

            <div>
              {WEB3FORMS_HCAPTCHA_SITEKEY && (
                <HCaptcha
                  ref={captchaRef}
                  sitekey={WEB3FORMS_HCAPTCHA_SITEKEY}
                  size={compactCaptcha ? "compact" : "normal"}
                  reCaptchaCompat={false}
                  theme="light"
                  onVerify={(token) => {
                    setCaptchaToken(token);
                    if (status === "error") {
                      setStatus("idle");
                      setFeedback(null);
                    }
                  }}
                  onExpire={() => setCaptchaToken(null)}
                  onError={() => setCaptchaToken(null)}
                />
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-h-[1.25rem]">
              {feedback && (
                <p
                  id="contact-feedback"
                  role={status === "error" ? "alert" : "status"}
                  className={`text-sm ${
                    status === "error"
                      ? "text-neutral-900 underline decoration-black/40 underline-offset-4"
                      : "text-neutral-700"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-all duration-150 ease-out hover:opacity-85 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated"
            >
              <span>{isSending ? "Sending…" : "Send message"}</span>
              {!isSending && (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
