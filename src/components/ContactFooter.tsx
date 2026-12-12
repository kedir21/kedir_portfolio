import { useEffect, useRef, useState, FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ContactFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard is blocked
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText('Please complete your name, email address, and message.');
      return;
    }
    setErrorText('');
    setSubmitted(true);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative z-30 -mt-8 rounded-t-[2rem] border-t border-[#F6F2EA]/15 bg-[linear-gradient(180deg,#160407_0%,#0F0204_58%,#080102_100%)] pt-24 pb-12 text-[#F6F2EA] sm:rounded-t-[2.75rem] lg:pt-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 border-b border-[#F6F2EA]/15 pb-16 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Finale Headline & Direct Links */}
          <div className="contact-reveal lg:col-span-6">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.2em] text-[#E7C6B5]">
              06 · Next Chapter
            </p>
            <h2 className="mt-3 font-editorial text-5xl font-semibold uppercase leading-[0.94] tracking-tight text-[#F6F2EA] sm:text-7xl [text-wrap:balance]">
              Let&apos;s Build Something{' '}
              <span className="italic text-[#F3D7C7]">Extraordinary.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#D6CEC5] sm:text-base">
              Open for full-stack roles, React &amp; Next.js projects, and technical
              collaborations from {PROFILE.location} and worldwide.
            </p>

            {/* Email + Copy Action */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 text-base font-medium text-[#F6F2EA] underline decoration-[#E7C6B5]/60 underline-offset-4 transition-colors hover:text-[#E7C6B5]"
              >
                <Mail className="h-4 w-4 text-[#E7C6B5]" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#F6F2EA]/25 px-3 text-[11px] font-medium text-[#E4DCD3] transition-colors hover:border-[#F6F2EA] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#E7C6B5]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social & CV Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F6F2EA]/25 px-4 py-2 text-xs font-semibold text-[#F6F2EA] transition-colors hover:border-[#F6F2EA] hover:bg-[#F6F2EA]/10"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F6F2EA]/25 px-4 py-2 text-xs font-semibold text-[#F6F2EA] transition-colors hover:border-[#F6F2EA] hover:bg-[#F6F2EA]/10"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F6F2EA]/25 px-4 py-2 text-xs font-semibold text-[#F6F2EA] transition-colors hover:border-[#F6F2EA] hover:bg-[#F6F2EA]/10"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Telegram</span>
              </a>

              <a
                href={PROFILE.cvUrl}
                download="Kedir_Nasir_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#F6F2EA] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#160406] transition-transform hover:scale-[1.03]"
              >
                <span>Download CV</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Inquiry Card */}
          <div className="contact-reveal rounded-2xl border border-[#F6F2EA]/14 bg-[#22060B]/90 p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-editorial text-3xl font-semibold text-[#F6F2EA]">
              Send a Direct Note
            </h3>
            <p className="mt-1 text-xs text-[#C7B9AE]">
              Share your project goals, timeline, or engineering opportunity.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7C6B5]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full border-b border-[#F6F2EA]/25 bg-transparent py-2.5 text-sm text-[#F6F2EA] placeholder-[#F6F2EA]/35 transition-colors focus:border-[#E7C6B5] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7C6B5]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full border-b border-[#F6F2EA]/25 bg-transparent py-2.5 text-sm text-[#F6F2EA] placeholder-[#F6F2EA]/35 transition-colors focus:border-[#E7C6B5] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E7C6B5]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what you would like to build together..."
                  className="mt-1.5 w-full resize-none border-b border-[#F6F2EA]/25 bg-transparent py-2.5 text-sm text-[#F6F2EA] placeholder-[#F6F2EA]/35 transition-colors focus:border-[#E7C6B5] focus:outline-none"
                />
              </div>

              {errorText && (
                <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
                  {errorText}
                </p>
              )}

              {submitted && (
                <p
                  role="status"
                  className="rounded-lg border border-[#F6F2EA]/20 bg-[#2A080C] px-4 py-2.5 text-xs text-[#F6F2EA]"
                >
                  Your email client has been opened with your message to{' '}
                  <span className="font-semibold">{PROFILE.email}</span>.
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#E63946] px-7 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:scale-[1.02] hover:bg-[#C92A37]"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {/* Quiet Editorial Footer Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#C7B9AE] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <a
            href="#hero"
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E7C6B5] transition-colors hover:text-white"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
