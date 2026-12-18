import Image from "next/image";
import Link from "next/link";

import { getSiteSettings } from "@/sanity/lib/queries";

const QUICK_LINKS = [
  { label: "Case Study", href: "#case-studies" },
  { label: "Our Services", href: "#services" },
  { label: "Our Process", href: "#process" },
];

export default async function Footer() {
  const settings = await getSiteSettings();
  const linkedin = settings?.social?.linkedin ?? undefined;
  const ctaUrl = settings?.footerCtaUrl ?? undefined;
  const linkedinIcon = (
    <Image
      src="/footer/linkedin.svg"
      alt=""
      width={36}
      height={36}
      unoptimized
    />
  );

  return (
    // id="contact": target of the header/hero consultation buttons.
    <footer id="contact" className="scroll-mt-[127px] bg-base-black text-white">
      {/* Desktop measurements are from the 1728px Figma frame: 98px side
          padding, a 689px text column, the logo at x=1038 and links at x=1380. */}
      <div className="flex flex-col gap-12 px-5 pt-14 md:px-[50px] md:pt-20 lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:px-[98px] lg:pt-[118px]">
        <div
          data-reveal
          className="flex flex-col items-start gap-6 md:gap-8 lg:max-w-[694px] lg:flex-1 lg:gap-10"
        >
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-10">
            <h2 className="font-display text-[30px] leading-[1.1] font-medium uppercase md:text-[44.79px] md:leading-[49.27px]">
              Looking for an assist?
            </h2>
            <p className="text-[18px] leading-[1.4] md:text-[21.6px]">
              Tell us about your challenge. Whether you&apos;re scaling
              operations, launching a new initiative, or restructuring for
              growth — we&apos;re ready to help.
            </p>
          </div>

          {/* Hidden until a link is set in Sanity → Site Settings. */}
          {ctaUrl && (
            <a
              href={ctaUrl}
              {...(ctaUrl.startsWith("mailto:")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex h-[54px] items-center gap-2 rounded-full bg-cream-white px-6 py-3 text-[18px] leading-[1.15] tracking-[-0.3125px] whitespace-nowrap text-base-black transition-colors hover:bg-yellow hover:leading-[1.35] hover:font-light hover:tracking-normal hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Let&apos;s Talk
              <Image
                src="/footer/arrow-right.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="hidden group-hover:block"
              />
            </a>
          )}
        </div>

        <div
          data-reveal
          className="flex items-start gap-10 lg:mr-[9%] lg:shrink-0 lg:gap-[73px] [--reveal-delay:120ms]"
        >
          <Link
            href="/"
            aria-label="DMS Consulting — home"
            className="block w-[180px] lg:mt-[6px] lg:w-[clamp(180px,15.6vw,269px)]"
          >
            <Image
              src="/footer/logo-white.png"
              alt="DMS Consulting"
              width={900}
              height={544}
              sizes="(min-width: 1024px) 269px, 180px"
              className="h-auto w-full"
            />
          </Link>

          <nav aria-label="Footer">
            <ul className="flex flex-col items-start gap-[6px] text-[15px] leading-[25.2px] whitespace-nowrap uppercase">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Padding on the outer div, border on the inner one, so the line spans
          exactly the content width. */}
      <div className="mt-14 px-5 md:px-[50px] lg:mt-[86px] lg:px-[98px]">
        <div className="flex items-center justify-between gap-6 border-t-[0.5px] border-white/60 pt-px pb-[21px]">
          <p className="text-[14px] leading-[28px] font-bold">
            © 2026, DMS Consulting. All rights reserved. Designed by{" "}
            <a
              href="https://depictbrands.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:text-orange hover:underline focus-visible:underline focus-visible:outline-none"
            >
              Depict Brands
            </a>
          </p>

          {/* Links once a LinkedIn URL is set in Sanity → Site Settings. */}
          {linkedin ? (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="DMS Consulting on LinkedIn"
              className="shrink-0 transition-opacity hover:opacity-70"
            >
              {linkedinIcon}
            </a>
          ) : (
            <span className="shrink-0">{linkedinIcon}</span>
          )}
        </div>
      </div>
    </footer>
  );
}
