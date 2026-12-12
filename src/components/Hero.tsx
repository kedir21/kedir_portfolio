import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE, ProjectItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onSelectProject?: (project: ProjectItem) => void;
}

const CALLOUTS = [
  {
    label: 'Full-Stack\nDeveloper',
    href: '#about',
    desktopPos: 'md:top-[19%] md:right-[3%] lg:right-[7%]',
  },
  {
    label: 'React &\nNext.js',
    href: '#skills',
    desktopPos: 'md:top-[41%] md:left-[2%] lg:left-[5%]',
  },
  {
    label: 'Node.js &\nMySQL',
    href: '#skills',
    desktopPos: 'md:top-[52%] md:right-[1%] lg:right-[4%]',
  },
  {
    label: 'UI/UX\nEngineering',
    href: '#projects',
    desktopPos: 'md:top-[64%] md:left-[3%] lg:left-[7%]',
  },
  {
    label: 'Addis Ababa\n· Remote',
    href: '#contact',
    desktopPos: 'md:top-[71%] md:right-[2%] lg:right-[6%]',
  },
];

export default function Hero(_props: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitGroupRef = useRef<SVGGElement>(null);
  const helloTextRef = useRef<SVGTextElement>(null);
  const backArcRef = useRef<SVGPathElement>(null);
  const frontArcRef = useRef<SVGPathElement>(null);
  const foregroundTypeRef = useRef<HTMLDivElement>(null);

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
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Animate orbital stroke paths drawing in
      [backArcRef.current, frontArcRef.current].forEach((pathEl) => {
        if (!pathEl) return;
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: length, strokeDashoffset: length });
      });

      if (helloTextRef.current) {
        tl.from(helloTextRef.current, {
          y: 26,
          opacity: 0,
          duration: 0.85,
        });
      }

      if (portraitGroupRef.current) {
        tl.from(
          portraitGroupRef.current,
          {
            y: 36,
            opacity: 0,
            duration: 1.0,
            ease: 'power2.out',
          },
          '-=0.55'
        );
      }

      if (backArcRef.current) {
        tl.to(
          backArcRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: 'power2.inOut',
          },
          '-=0.7'
        );
      }

      if (frontArcRef.current) {
        tl.to(
          frontArcRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            ease: 'power2.inOut',
          },
          '-=0.55'
        );
      }

      if (foregroundTypeRef.current) {
        tl.from(
          '.hero-name-word',
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
          },
          '-=0.65'
        );
      }

      tl.from(
        '.hero-callout',
        {
          scale: 0.92,
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
        },
        '-=0.5'
      ).from(
        '.hero-action-footer',
        {
          y: 18,
          opacity: 0,
          duration: 0.65,
        },
        '-=0.45'
      );

      // Cohesive scroll-linked depth separation into Act II
      const scrollTriggerConfig = {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      };

      if (stageRef.current) {
        gsap.to(stageRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: scrollTriggerConfig,
        });
      }

      if (foregroundTypeRef.current) {
        gsap.to(foregroundTypeRef.current, {
          y: -34,
          ease: 'none',
          scrollTrigger: scrollTriggerConfig,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#0C0C0E] text-[#F5F1E8]"
    >
      {/* Subtle studio key-light & deep matte vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_56%_58%_at_50%_38%,rgba(245,241,232,0.08)_0%,rgba(255,77,28,0.035)_38%,rgba(12,12,14,0.92)_76%)]"
      />

      {/* Unified subtle editorial film grain overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045] mix-blend-screen"
      >
        <filter id="editorialGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#editorialGrain)" />
      </svg>

      {/* Main Centered Editorial Stage */}
      <div
        ref={stageRef}
        className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-between px-4 pt-4 pb-10 sm:px-8 lg:pt-6"
      >
        {/* Center Composition: SVG Curved Hello + Sweeping Orbit Arc + Monochrome Portrait + Flanking Callouts */}
        <div className="relative mx-auto w-full max-w-[820px] pt-2">
          {/* Desktop Flanking Interactive Capability Callouts */}
          {CALLOUTS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`hero-callout group absolute z-30 hidden md:inline-flex items-center rounded-xl border border-[#FF4D1C]/50 bg-[#121215]/88 px-4 py-2 text-center text-xs font-medium leading-tight text-[#F5F1E8] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF4D1C] hover:bg-[#1B1210] ${item.desktopPos}`}
            >
              {/* Vermilion corner pointer accent inspired by reference */}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -left-1 h-2.5 w-2.5 rounded-tr-sm rounded-bl-md bg-[#FF4D1C] transition-transform duration-200 group-hover:scale-125"
              />
              <span className="whitespace-pre-line">{item.label}</span>
            </a>
          ))}

          {/* Unified SVG Composition: Back Orbit Arc + Monochrome Portrait + Curved Hello + Front Arrow */}
          <svg
            viewBox="0 0 900 840"
            role="img"
            aria-label={`${PROFILE.name} — ${PROFILE.role}`}
            className="mx-auto block h-auto w-full max-w-[740px]"
          >
            <defs>
              {/* High-contrast monochrome silver-gelatin darkroom filter */}
              <filter id="silverGelatinBW" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="
                    0.299 0.587 0.114 0 0
                    0.299 0.587 0.114 0 0
                    0.299 0.587 0.114 0 0
                    0     0     0     1 0
                  "
                />
                <feComponentTransfer>
                  <feFuncR type="linear" slope="1.26" intercept="-0.09" />
                  <feFuncG type="linear" slope="1.26" intercept="-0.09" />
                  <feFuncB type="linear" slope="1.26" intercept="-0.09" />
                </feComponentTransfer>
              </filter>

              {/* Soft anatomical contour feathering + bottom fade */}
              <linearGradient
                id="refPortraitFade"
                x1="0"
                y1="110"
                x2="0"
                y2="825"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="68%" stopColor="white" stopOpacity="1" />
                <stop offset="90%" stopColor="white" stopOpacity="0.4" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>

              <filter id="refFeather" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="20" />
              </filter>

              <mask
                id="refPortraitMask"
                maskUnits="userSpaceOnUse"
                x="140"
                y="105"
                width="620"
                height="730"
              >
                <rect x="140" y="105" width="620" height="730" fill="black" />
                <g filter="url(#refFeather)" fill="url(#refPortraitFade)">
                  {/* Head & Cap */}
                  <ellipse cx="452" cy="272" rx="116" ry="152" />
                  {/* Shoulders & Crossed-presence Torso */}
                  <path d="M 218 835 L 236 530 C 254 426, 336 382, 452 378 C 568 382, 650 426, 668 530 L 686 835 Z" />
                </g>
              </mask>

              {/* Subtle chiaroscuro studio edge shading */}
              <radialGradient id="refStudioChiaroscuro" cx="48%" cy="36%" r="52%">
                <stop offset="50%" stopColor="#0C0C0E" stopOpacity="0" />
                <stop offset="100%" stopColor="#0C0C0E" stopOpacity="0.72" />
              </radialGradient>

              {/* Curved Arch Path for "Hello" above head */}
              <path id="helloArchPath" d="M 280 185 A 185 130 0 0 1 620 185" />
            </defs>

            {/* Layer 1: Upper-Right White Orbit Arc (sweeps behind shoulder) */}
            <path
              ref={backArcRef}
              d="M 594 148 C 696 225, 704 375, 578 485"
              fill="none"
              stroke="#F5F1E8"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.92"
            />

            {/* Layer 2: Art-Directed Monochrome Studio Portrait */}
            <g
              ref={portraitGroupRef}
              mask="url(#refPortraitMask)"
              filter="url(#silverGelatinBW)"
            >
              {!imgFailed ? (
                <g transform="rotate(-1.5 452 460)">
                  <image
                    href={imgSrc}
                    x="152"
                    y="105"
                    width="600"
                    height="900"
                    preserveAspectRatio="xMidYMin slice"
                    onError={handleImageError}
                  />
                </g>
              ) : (
                <rect x="200" y="140" width="500" height="680" fill="#1A1A1E" />
              )}
              <rect
                x="140"
                y="105"
                width="620"
                height="730"
                fill="url(#refStudioChiaroscuro)"
              />
            </g>

            {/* Layer 3: Curved "Hello" Display Type */}
            <text
              ref={helloTextRef}
              fill="#F5F1E8"
              fontSize="82"
              fontWeight="800"
              letterSpacing="2"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <textPath href="#helloArchPath" startOffset="50%" textAnchor="middle">
                Hello
              </textPath>
            </text>

            {/* Layer 4: Lower-Left Curved Orbit Arrow pointing to "I'm" */}
            <path
              ref={frontArcRef}
              d="M 236 518 C 175 590, 175 695, 224 756 M 208 750 L 226 758 L 230 738"
              fill="none"
              stroke="#F5F1E8"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.92"
            />
          </svg>

          {/* Overlapping Foreground Typography ("I'm Kedir") + Bottom-Right Action */}
          <div
            ref={foregroundTypeRef}
            className="relative z-20 -mt-20 flex flex-col items-start justify-between gap-6 px-2 sm:-mt-28 md:flex-row md:items-end md:px-10 lg:-mt-32"
          >
            <h1 className="leading-[0.84] tracking-tight select-none">
              <span className="block overflow-hidden">
                <span className="hero-name-word block font-sans text-[clamp(3.2rem,8.5vw,5.4rem)] font-extrabold text-[#F5F1E8] drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]">
                  I&apos;m
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-name-word block font-sans text-[clamp(4.1rem,11.5vw,7.4rem)] font-extrabold text-[#FF4D1C] drop-shadow-[0_14px_34px_rgba(0,0,0,0.85)]">
                  {PROFILE.firstName}
                </span>
              </span>
            </h1>

            {/* Bottom-Right Editorial Prompt + Arrow (matching reference) */}
            <div className="hero-action-footer flex flex-col items-start gap-4 pb-2 md:items-end md:text-right">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 text-base font-medium leading-snug text-[#F5F1E8] transition-colors hover:text-[#FF4D1C] sm:text-lg"
              >
                <span>
                  Let&apos;s build your
                  <br className="hidden sm:inline" /> digital future
                </span>
                <ArrowRight
                  className="h-5 w-5 text-[#FF4D1C] transition-transform duration-200 group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                <a
                  href={PROFILE.cvUrl}
                  download="Kedir_Nasir_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#F5F1E8] transition-colors hover:text-[#FF4D1C]"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF4D1C]" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-zinc-700">
                  ·
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="transition-colors hover:text-[#F5F1E8]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-[#F5F1E8]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="transition-colors hover:text-[#F5F1E8]"
                >
                  <Send className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="transition-colors hover:text-[#F5F1E8]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Responsive Callout Grid (visible on < md so nothing collides) */}
          <div className="mt-8 grid grid-cols-2 gap-2.5 md:hidden">
            {CALLOUTS.slice(0, 4).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative flex items-center justify-center rounded-xl border border-[#FF4D1C]/45 bg-[#121215]/90 px-3 py-2.5 text-center text-xs font-medium text-[#F5F1E8]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -left-0.5 h-2 w-2 rounded-tr-sm rounded-bl-md bg-[#FF4D1C]"
                />
                <span>{item.label.replace('\n', ' ')}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Smooth Sheet Transition into Act II (The Digital Architecture) */}
      <div className="relative z-20 rounded-t-[2rem] bg-[#F6F2EA] px-6 py-7 text-[#171412] sm:rounded-t-[2.75rem] lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="italic text-[#FF4D1C]">The Architecture</span>
            <span className="mx-3 text-zinc-400" aria-hidden="true">
              —
            </span>
            <span>Scroll to explore the craft.</span>
          </p>
          <a
            href="#story"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#171412] transition-colors hover:text-[#FF4D1C]"
          >
            Continue Story ↓
          </a>
        </div>
      </div>
    </section>
  );
}
