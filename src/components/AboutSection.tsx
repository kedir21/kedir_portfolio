import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const photoImgRef = useRef<HTMLImageElement>(null);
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
      if (photoRef.current) {
        gsap.from(photoRef.current, {
          clipPath: 'inset(14% 0% 14% 0% round 24px)',
          scale: 1.04,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }

      if (photoImgRef.current) {
        gsap.to(photoImgRef.current, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-30 -mt-8 rounded-t-[2rem] border-t border-[#F6F2EA]/15 bg-[linear-gradient(160deg,#580F1A_0%,#3C0911_55%,#2D070D_100%)] pt-20 pb-28 text-[#F6F2EA] sm:rounded-t-[2.75rem] lg:pt-28 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Cropped Editorial Portrait Plate framed in deep burgundy */}
          <div className="lg:col-span-5">
            <div
              ref={photoRef}
              className="relative overflow-hidden rounded-t-[10rem] rounded-b-2xl border border-[#F6F2EA]/25 bg-[#24050A] p-3 shadow-[0_26px_75px_rgba(18,3,6,0.45)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[9.25rem] rounded-b-xl bg-[#160406]">
                {!imgFailed ? (
                  <img
                    ref={photoImgRef}
                    src={imgSrc}
                    alt={`${PROFILE.name} — ${PROFILE.location}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="h-[108%] w-full -translate-y-[4%] object-cover object-[50%_10%] contrast-[1.06] saturate-[0.94]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#160406] font-editorial text-5xl text-[#F6F2EA]">
                    KN
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#160406]/90 via-[#160406]/35 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[#F6F2EA]">
                  <div>
                    <p className="font-editorial text-2xl font-semibold leading-none">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1 text-[11px] text-[#E4DCD3]">
                      {PROFILE.role}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[#F3D7C7]">
                    Addis Ababa
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Personal Narrative Column */}
          <div className="lg:col-span-7">
            <p className="about-reveal font-mono-tabular text-xs font-semibold uppercase tracking-[0.2em] text-[#F3D7C7]">
              05 · About Me
            </p>

            <h2 className="about-reveal mt-3 font-editorial text-5xl font-semibold tracking-tight text-[#F6F2EA] sm:text-6xl [text-wrap:balance]">
              Crafting neat, fast code from Addis Ababa.
            </h2>

            <div className="about-reveal mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7C6B5]">
              <MapPin className="h-3.5 w-3.5 text-[#F3D7C7]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.availability}</span>
            </div>

            <p className="about-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#F6F2EA]/92 sm:text-lg">
              {PROFILE.bio}
            </p>

            <p className="about-reveal mt-4 max-w-2xl text-sm leading-relaxed text-[#E7C6B5]">
              Across e-commerce storefronts, OpenAI summarization tools, real-time video
              conferencing, and full-stack community forums, my focus remains consistent:
              clean architecture, responsive interfaces, and reliable user experiences.
            </p>

            <div className="about-reveal mt-8 grid grid-cols-3 gap-6 border-t border-b border-[#F6F2EA]/18 py-6">
              <div>
                <p className="font-editorial text-4xl font-semibold text-[#F3D7C7] tabular-nums">
                  07
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#E4DCD3]">
                  Deployed Apps
                </p>
              </div>
              <div>
                <p className="font-editorial text-4xl font-semibold text-[#F3D7C7] tabular-nums">
                  09
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#E4DCD3]">
                  Core Technologies
                </p>
              </div>
              <div>
                <p className="font-editorial text-4xl font-semibold text-[#F3D7C7]">
                  React
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#E4DCD3]">
                  &amp; Next.js Focus
                </p>
              </div>
            </div>

            <div className="about-reveal mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.cvUrl}
                download="Kedir_Nasir_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F6F2EA] px-7 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#2D070D] whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03] hover:bg-[#F3D7C7]"
              >
                <span>Download CV</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F6F2EA]/35 px-7 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#F6F2EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#F6F2EA] hover:bg-[#F6F2EA]/12"
              >
                <span>Get in Touch</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
