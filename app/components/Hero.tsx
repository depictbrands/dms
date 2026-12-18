import Link from "next/link";

import { getHomeHero, type HeroContent } from "@/sanity/lib/queries";

/** Copy from the Figma design, used until the field is filled in Sanity. */
const FALLBACK = {
  heading: "Where Strategy Meets Momentum",
  body: "An operations management firm for founders, executives, and institutions at the intersection of growth and scale. We align strategy, operations, and delivery into measurable results.",
  primaryCta: { label: "Schedule a Consultation", href: "#contact" },
  secondaryCta: { label: "View Our Work", href: "#case-studies" },
};

function resolveCta(
  cta: HeroContent["primaryCta"],
  fallback: { label: string; href: string },
) {
  return cta?.label && cta?.href ? { label: cta.label, href: cta.href } : fallback;
}

/*
 * Phone layout when a portrait (9:16) video is uploaded.
 * The video keeps its real 9:16 shape and is pinned to the bottom of the hero, so the
 * whole frame is always visible. In the current cut the subject (the three circles)
 * never rises above about 52% of the frame, which is 0.85 × section-width above the
 * bottom edge. Bottom padding on the copy reserves that band plus a 32px gap; %
 * padding is relative to width, so it scales with the phone. If the animation is
 * re-cut, update the 85%.
 */
const MOBILE_VIDEO_CLASSES =
  "inset-x-0 bottom-0 w-full aspect-9/16 md:inset-0 md:size-full md:aspect-auto";
const MOBILE_TEXT_PADDING = "pb-[calc(85%+32px)]";

export default async function Hero() {
  const hero = await getHomeHero();

  const heading = hero?.heading || FALLBACK.heading;
  const body = hero?.body || FALLBACK.body;
  const primaryCta = resolveCta(hero?.primaryCta, FALLBACK.primaryCta);
  const secondaryCta = resolveCta(hero?.secondaryCta, FALLBACK.secondaryCta);
  const posterUrl = hero?.posterUrl ?? undefined;
  /** With a portrait cut, phones get a bottom-anchored 9:16 video below the copy (see MOBILE_* below). */
  const hasMobileVideo = Boolean(hero?.mobileVideoUrl);

  return (
    <section
      aria-labelledby="hero-heading"
      className={`relative isolate flex min-h-[640px] overflow-hidden bg-cream bg-cover bg-center lg:min-h-[990px] ${
        hasMobileVideo ? "md:bg-(image:--hero-poster)" : "bg-(image:--hero-poster)"
      }`}
      style={
        posterUrl
          ? ({ "--hero-poster": `url(${posterUrl})` } as React.CSSProperties)
          : undefined
      }
    >
      {(hero?.videoUrl || hero?.mobileVideoUrl) && (
        <video
          className={`absolute -z-10 object-cover motion-reduce:hidden ${
            hasMobileVideo ? MOBILE_VIDEO_CLASSES : "inset-0 size-full"
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={posterUrl}
          aria-hidden="true"
        >
          {/* The browser plays the first <source> whose media query matches, so the
              portrait cut must come first. 767.98px sits just under Tailwind's md (48rem). */}
          {hero.mobileVideoUrl && (
            <source
              src={hero.mobileVideoUrl}
              type={hero.mobileVideoMimeType ?? undefined}
              media="(max-width: 767.98px)"
            />
          )}
          {hero.videoUrl && (
            <source src={hero.videoUrl} type={hero.videoMimeType ?? undefined} />
          )}
        </video>
      )}

      <div
        className={`flex w-full flex-col items-start gap-6 px-5 pt-24 md:gap-8 md:pb-16 ${
          hasMobileVideo ? MOBILE_TEXT_PADDING : "pb-16"
        } md:px-[50px] md:pt-40 lg:gap-10 lg:pr-[70px] lg:pl-[17.3%] lg:pt-75`}
      >
        <h1
          id="hero-heading"
          data-reveal="heading"
          className="max-w-[800px] text-balance font-display text-[34px] leading-[1.1] font-medium uppercase text-blue md:text-[44.79px] md:leading-[49.27px]"
        >
          {heading}
        </h1>

        <div className="flex flex-col items-start gap-6 md:gap-8 lg:gap-10">
          <p
            data-reveal
            className="max-w-[479px] text-[18px] leading-[1.35] font-light text-blue whitespace-pre-line [--reveal-delay:150ms]"
          >
            {body}
          </p>

          <div data-reveal className="flex flex-wrap items-center gap-6 [--reveal-delay:300ms]">
            <Link
              href={primaryCta.href}
              className="flex h-[54px] items-center justify-center rounded-full bg-blue px-6 py-3 text-[16px] leading-6 tracking-[-0.3125px] whitespace-nowrap text-white transition-opacity hover:opacity-90"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={secondaryCta.href}
              className="flex h-[54px] items-center justify-center rounded-full border border-blue px-[25px] py-[13px] text-[16px] leading-6 tracking-[-0.3125px] whitespace-nowrap text-blue transition-colors hover:bg-blue hover:text-white"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
