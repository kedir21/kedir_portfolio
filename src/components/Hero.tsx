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
      className="relative overflow-x-clip bg-[radial-gradient(ellipse_66%_62%_at_50%_40%,#6E141E_0%,#3D0A11_46%,#160406_100%)] text-[#F6F2EA]"
    >
      {/* Subtle burgundy studio key-light rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_52%_at_50%_38%,rgba(243,215,199,0.12)_0%,rgba(166,28,43,0.16)_38%,rgba(22,4,6,0)_74%)]"
      />

      {/* Unified editorial film grain overlay */}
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
        <div className="relative mx-auto w-full max-w-[820px] pt-2">
          {/* Desktop Flanking Interactive Capability Callouts */}
          {CALLOUTS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`hero-callout group absolute z-30 hidden md:inline-flex items-center rounded-xl border border-[#E63946]/55 bg-[#20060A]/88 px-4 py-2 text-center text-xs font-medium leading-tight text-[#F6F2EA] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F3D7C7] hover:bg-[#32090F] ${item.desktopPos}`}
            >
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -left-1 h-2.5 w-2.5 rounded-tr-sm rounded-bl-md bg-[#E63946] transition-transform duration-200 group-hover:scale-125"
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
              {/* High-contrast monochrome silver-gelatin darkroom filter with subtle warm burgundy shadow tone */}
              <filter id="silverGelatinBW" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="
                    0.31 0.59 0.12 0 0.015
                    0.29 0.57 0.11 0 0.002
                    0.29 0.56 0.11 0 0.004
                    0    0    0    1 0
                  "
                />
                <feComponentTransfer>
                  <feFuncR type="linear" slope="1.25" intercept="-0.08" />
                  <feFuncG type="linear" slope="1.25" intercept="-0.09" />
                  <feFuncB type="linear" slope="1.25" intercept="-0.09" />
                </feComponentTransfer>
              </filter>

              <linearGradient
                id="refPortraitFade"
                x1="0"
                y1="110"
                x2="0"
                y2="825"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="66%" stopColor="white" stopOpacity="1" />
                <stop offset="89%" stopColor="white" stopOpacity="0.4" />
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
                  <ellipse cx="452" cy="272" rx="116" ry="152" />
                  <path d="M 218 835 L 236 530 C 254 426, 336 382, 452 378 C 568 382, 650 426, 668 530 L 686 835 Z" />
                </g>
              </mask>

              {/* Deep burgundy chiaroscuro edge shading */}
              <radialGradient id="refStudioChiaroscuro" cx="48%" cy="36%" r="52%">
                <stop offset="48%" stopColor="#160406" stopOpacity="0" />
                <stop offset="100%" stopColor="#160406" stopOpacity="0.76" />
              </radialGradient>

              <path id="helloArchPath" d="M 280 185 A 185 130 0 0 1 620 185" />
            </defs>

            {/* Layer 1: Upper-Right Warm Ivory Orbit Arc */}
            <path
              ref={backArcRef}
              d="M 594 148 C 696 225, 704 375, 578 485"
              fill="none"
              stroke="#F6F2EA"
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
                <rect x="200" y="140" width="500" height="680" fill="#2A080C" />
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
              fill="#F6F2EA"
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
              stroke="#F6F2EA"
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
                <span className="hero-name-word block font-sans text-[clamp(3.2rem,8.5vw,5.4rem)] font-extrabold text-[#F6F2EA] drop-shadow-[0_12px_28px_rgba(22,4,6,0.85)]">
                  I&apos;m
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-name-word block font-sans text-[clamp(4.1rem,11.5vw,7.4rem)] font-extrabold text-[#E63946] drop-shadow-[0_14px_34px_rgba(22,4,6,0.85)]">
                  {PROFILE.firstName}
                </span>
              </span>
            </h1>

            <div className="hero-action-footer flex flex-col items-start gap-4 pb-2 md:items-end md:text-right">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 text-base font-medium leading-snug text-[#F6F2EA] transition-colors hover:text-[#F3D7C7] sm:text-lg"
              >
                <span>
                  Let&apos;s build your
                  <br className="hidden sm:inline" /> digital future
                </span>
                <ArrowRight
                  className="h-5 w-5 text-[#E63946] transition-transform duration-200 group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#D6CEC5]">
                <a
                  href={PROFILE.cvUrl}
                  download="Kedir_Nasir_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#F6F2EA] transition-colors hover:text-[#E63946]"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E63946]" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-[#F6F2EA]/25">
                  ·
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="transition-colors hover:text-white"
                >
                  <Send className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Responsive Callout Grid */}
          <div className="mt-8 grid grid-cols-2 gap-2.5 md:hidden">
            {CALLOUTS.slice(0, 4).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative flex items-center justify-center rounded-xl border border-[#E63946]/50 bg-[#20060A]/90 px-3 py-2.5 text-center text-xs font-medium text-[#F6F2EA]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -left-0.5 h-2 w-2 rounded-tr-sm rounded-bl-md bg-[#E63946]"
                />
                <span>{item.label.replace('\n', ' ')}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Smooth Warm Alabaster Sheet Transition into Act II */}
      <div className="relative z-20 rounded-t-[2rem] border-t border-[#6E141E]/15 bg-[#F6F0E6] px-6 py-7 text-[#24060B] sm:rounded-t-[2.75rem] lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="italic text-[#8B1E24]">The Architecture</span>
            <span className="mx-3 text-[#24060B]/25" aria-hidden="true">
              —
            </span>
            <span>Scroll to explore the craft.</span>
          </p>
          <a
            href="#story"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1622] transition-colors hover:text-[#24060B]"
          >
            Continue Story ↓
          </a>
        </div>
      </div>
    </section>
  );
}
