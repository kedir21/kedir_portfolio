import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Craft', href: '#story' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F5F1E8]/10 bg-[#0C0C0E]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element Editorial Brand Wordmark */}
        <a
          href="#hero"
          className="font-editorial text-2xl font-semibold tracking-wide text-[#F5F1E8] whitespace-nowrap shrink-0 transition-colors hover:text-[#FF4D1C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D1C]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F1E8] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#FF4D1C] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D1C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.cvUrl}
            download="Kedir_Nasir_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#F5F1E8]/35 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F1E8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#FF4D1C] hover:bg-[#FF4D1C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
          >
            <span>Download CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F1E8]/20 text-[#F5F1E8] transition-colors hover:border-[#FF4D1C] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#F5F1E8]/10 bg-[#0C0C0E] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300 transition-colors hover:text-[#F5F1E8]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.cvUrl}
              download="Kedir_Nasir_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#FF4D1C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
