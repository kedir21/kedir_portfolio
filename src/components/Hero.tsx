import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onSelectProject?: (project: ProjectItem) => void;
}

export default function Hero({ onSelectProject }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Ref = useRef<HTMLSpanElement>(null);
  const word3Ref = useRef<HTMLSpanElement>(null);
  const floatCodeRef = useRef<HTMLDivElement>(null);
  const floatProjectRef = useRef<HTMLButtonElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  const [imgSrc, setImgSrc] = useState(PROFILE.portraitUrl);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImageError = () => {
    if (imgSrc !== PROFILE.fallbackPortraitUrl) {
      setImgSrc(PROFILE.fallbackPortraitUrl);
    } else {
      setImgFailed(true);
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Choreographed opening entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-meta', {
        y: 14,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
      })
        .from(
          '.hero-word-inner',
          {
            yPercent: 112,
            opacity: 0,
            duration: 0.95,
            stagger: 0.11,
          },
          '-=0.35'
        )
        .from(
          portraitRef.current,
          {
            scale: 1.06,
            y: 28,
            opacity: 0,
            duration: 1.1,
            ease: 'power2.out',
          },
          '-=0.85'
        )
        .from(
          '.hero-dossier',
          {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
          },
          '-=0.55'
        )
        .from(
          '.hero-float-layer',
          {
            y: 28,
            opacity: 0,
            duration: 0.75,
            stagger: 0.14,
          },
          '-=0.55'
        );

      // Connected multi-plane scroll parallax leading into Act II
      const scrollOpts = {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      };

      if (word1Ref.current) {
        gsap.to(word1Ref.current, { x: -46, opacity: 0.35, ease: 'none', scrollTrigger: scrollOpts });
      }
      if (word2Ref.current) {
        gsap.to(word2Ref.current, { x: 48, opacity: 0.35, ease: 'none', scrollTrigger: scrollOpts });
      }
      if (word3Ref.current) {
        gsap.to(word3Ref.current, { y: -24, ease: 'none', scrollTrigger: scrollOpts });
      }
      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          yPercent: -8,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: scrollOpts,
        });
      }
      if (haloRef.current) {
        gsap.to(haloRef.current, {
          scale: 1.15,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: scrollOpts,
        });
      }
      if (floatCodeRef.current) {
        gsap.to(floatCodeRef.current, {
          y: -64,
          rotate: -4,
          ease: 'none',
          scrollTrigger: scrollOpts,
        });
      }
      if (floatProjectRef.current) {
        gsap.to(floatProjectRef.current, {
          y: -85,
          rotate: 3,
          ease: 'none',
          scrollTrigger: scrollOpts,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[radial-gradient(ellipse_78%_72%_at_56%_42%,#6B131B_0%,#39090E_46%,#160406_100%)] text-[#F6F2EA]"
    >
      {/* Subtle architectural concentric orbital rings behind stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F6F2EA]/[0.06] sm:h-[680px] sm:w-[680px]" />
        <div className="absolute top-1/2 left-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F6F2EA]/[0.035] hidden lg:block" />
      </div>

      {/* Warm studio rim-lighting glow behind Kedir's portrait */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(231,198,181,0.18)_0%,rgba(168,31,42,0.34)_38%,rgba(22,4,6,0)_72%)] lg:left-[56%]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-8 pb-16 lg:px-10 lg:pt-10 lg:pb-20">
        {/* Top Architectural Coordinates Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F6F2EA]/10 pb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7C6B5]">
          <p className="hero-meta">
            {PROFILE.location}
            <span className="mx-2.5 text-[#F6F2EA]/30" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-tabular text-[#D6CEC5]">09°01′N 38°44′E</span>
          </p>
          <p className="hero-meta text-[#F6F2EA]">{PROFILE.availability}</p>
        </div>

        {/* Multi-Plane Editorial Stage */}
        <div className="relative mt-8 grid grid-cols-1 items-end gap-8 lg:mt-10 lg:min-h-[600px] lg:grid-cols-12">
          {/* Depth Plane 1: Monumental Background Typography (behind portrait shoulders) */}
          <div className="relative z-0 lg:col-span-12 lg:pointer-events-none">
            <h1 className="font-editorial font-semibold uppercase leading-[0.86] tracking-[-0.02em] text-[#F6F2EA] select-none">
              <span className="block overflow-hidden text-[clamp(3.3rem,9.2vw,7.6rem)]">
                <span ref={word1Ref} className="hero-word-inner block">
                  Designing
                </span>
              </span>
              <span className="block overflow-hidden text-[clamp(3.3rem,9.2vw,7.6rem)] lg:pl-[14%]">
                <span
                  ref={word2Ref}
                  className="hero-word-inner block italic text-[#F3D7C7]"
                >
                  The Digital
                </span>
              </span>
            </h1>
          </div>

          {/* Depth Plane 2: Center-Right Seamless Blended Studio Portrait */}
          <div className="relative z-10 flex justify-center lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:justify-center">
            <div
              ref={portraitRef}
              className="relative w-full max-w-[340px] sm:max-w-[390px] lg:ml-[10%] lg:max-w-[420px]"
            >
              {!imgFailed ? (
                <svg
                  viewBox="80 35 864 1185"
                  role="img"
                  aria-label={`${PROFILE.name} — ${PROFILE.role}`}
                  className="block h-auto w-full"
                >
                  <defs>
                    {/* Studio contrast + warm oxblood tonal harmony */}
                    <filter id="heroStudioGrade" colorInterpolationFilters="sRGB">
                      <feColorMatrix
                        type="matrix"
                        values="
                          1.05  0.02  0.00  0  0.01
                          0.01  1.01  0.00  0  0.00
                          0.00  0.00  0.96  0  0.00
                          0     0     0     1  0
                        "
                      />
                    </filter>

                    {/* Vertical dissolve so torso melts invisibly into oxblood & foreground type */}
                    <linearGradient
                      id="heroPortraitFade"
                      x1="0"
                      y1="35"
                      x2="0"
                      y2="1205"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="white" stopOpacity="1" />
                      <stop offset="62%" stopColor="white" stopOpacity="1" />
                      <stop offset="86%" stopColor="white" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </linearGradient>

                    <filter id="heroSilhouetteFeather" x="-15%" y="-15%" width="130%" height="130%">
                      <feGaussianBlur stdDeviation="28" />
                    </filter>

                    <mask
                      id="heroPortraitMask"
                      maskUnits="userSpaceOnUse"
                      x="80"
                      y="35"
                      width="864"
                      height="1185"
                    >
                      <rect x="80" y="35" width="864" height="1185" fill="black" />
                      <g filter="url(#heroSilhouetteFeather)" fill="url(#heroPortraitFade)">
                        {/* Cap & Head */}
                        <ellipse cx="512" cy="340" rx="192" ry="252" />
                        {/* Neck, Collar & Sloping Shoulders */}
                        <path d="M 95 1220 L 95 900 C 120 695, 250 605, 512 595 C 774 605, 904 695, 929 900 L 929 1220 Z" />
                      </g>
                    </mask>

                    {/* Subtle warm oxblood edge vignette */}
                    <radialGradient id="heroRimVignette" cx="50%" cy="38%" r="54%">
                      <stop offset="54%" stopColor="#160406" stopOpacity="0" />
                      <stop offset="100%" stopColor="#160406" stopOpacity="0.65" />
                    </radialGradient>
                  </defs>

                  <g mask="url(#heroPortraitMask)" filter="url(#heroStudioGrade)">
                    <image
                      href={imgSrc}
                      x="0"
                      y="0"
                      width="1024"
                      height="1536"
                      preserveAspectRatio="xMidYMin slice"
                      onError={handleImageError}
                    />
                    <rect
                      x="80"
                      y="35"
                      width="864"
                      height="1185"
                      fill="url(#heroRimVignette)"
                    />
                  </g>
                </svg>
              ) : (
                <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-2xl border border-[#F6F2EA]/20 bg-[#2A080C] p-8 text-center">
                  <span className="font-editorial text-6xl font-semibold text-[#F6F2EA]">
                    KN
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Depth Plane 3: Foreground Overlapping "EXPERIENCE." + Editorial Dossier */}
          <div className="relative z-20 lg:col-span-7 lg:pt-28">
            <div className="overflow-hidden">
              <span
                ref={word3Ref}
                className="hero-word-inner block font-editorial text-[clamp(3.1rem,8.4vw,6.8rem)] font-semibold uppercase leading-[0.88] tracking-[-0.02em] text-[#F6F2EA] drop-shadow-[0_14px_32px_rgba(22,4,6,0.8)]"
              >
                Experience.
              </span>
            </div>

            <div className="mt-6 max-w-lg space-y-5 rounded-2xl border border-[#F6F2EA]/15 bg-[#160406]/78 p-6 backdrop-blur-md">
              <p className="hero-dossier text-sm leading-relaxed text-[#E4DCD3] sm:text-base">
                {PROFILE.intro}{' '}
                <span className="text-[#C7B9AE]">
                  Specializing in React, Next.js, Node.js, and responsive full-stack
                  architecture.
                </span>
              </p>

              <div className="hero-dossier flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F6F2EA] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-[#160406] whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2EA]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.cvUrl}
                  download="Kedir_Nasir_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F6F2EA]/35 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F6F2EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#F6F2EA] hover:bg-[#F6F2EA]/10"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="hero-dossier flex flex-wrap items-center gap-5 border-t border-[#F6F2EA]/10 pt-4 text-xs font-medium text-[#D6CEC5]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Github className="h-3.5 w-3.5 text-[#E7C6B5]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#E7C6B5]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Send className="h-3.5 w-3.5 text-[#E7C6B5]" aria-hidden="true" />
                  <span>Telegram</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-[#E7C6B5]" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Foreground Floating Depth Layers */}
          <div className="relative z-20 hidden flex-col items-end gap-5 lg:col-span-5 lg:flex lg:pb-4">
            {/* Floating Code Fragment */}
            <div
              ref={floatCodeRef}
              aria-hidden="true"
              className="hero-float-layer w-56 rounded-xl border border-[#F6F2EA]/20 bg-[#1B0609]/90 p-4 shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-[#F6F2EA]/10 pb-2 text-[10px]">
                <span className="font-semibold uppercase tracking-widest text-[#E7C6B5]">
                  Kedir.tsx
                </span>
                <span className="font-mono-tabular text-[#C7B9AE]">Full-Stack</span>
              </div>
              <pre className="mt-2.5 font-mono-tabular text-[11px] leading-relaxed text-[#F6F2EA]/90">
{`const craft = {
  ui: 'React · Next.js',
  api: 'Node · MySQL',
  city: 'Addis Ababa'
};`}
              </pre>
            </div>

            {/* Interactive Floating Live Project Preview */}
            <button
              ref={floatProjectRef}
              type="button"
              onClick={() => onSelectProject?.(PROJECTS[0])}
              className="hero-float-layer group w-56 overflow-hidden rounded-xl border border-[#F6F2EA]/20 bg-[#160406]/95 p-2 text-left shadow-2xl transition-colors hover:border-[#E7C6B5]"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[#2A080C]">
                <img
                  src={PROJECTS[0].cover}
                  alt={`${PROJECTS[0].title} featured preview`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-2 flex items-center justify-between px-1 pb-0.5">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-[#F6F2EA]">
                    {PROJECTS[0].title}
                  </p>
                  <p className="truncate text-[10px] text-[#C7B9AE]">
                    {PROJECTS[0].tech.slice(0, 3).join(' · ')}
                  </p>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#E7C6B5]" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Sheet Transition into Act II */}
      <div className="relative z-20 rounded-t-[2rem] bg-[#F6F2EA] px-6 py-8 text-[#171412] sm:rounded-t-[2.75rem] lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="italic text-[#8B1E24]">The Architecture</span>
            <span className="mx-3 text-zinc-400" aria-hidden="true">
              —
            </span>
            <span>Scroll to watch the stack unfold.</span>
          </p>
          <a
            href="#story"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B1E24] transition-colors hover:text-[#171412]"
          >
            Begin Story ↓
          </a>
        </div>
      </div>
    </section>
  );
}
