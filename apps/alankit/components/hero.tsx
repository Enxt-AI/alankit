"use client";

import Link from "next/link";
import MorphSlider from "./MorphSlider";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1920&q=85",
  },
  {
    image:
      "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1920&q=85",
  },
  {
    image:
      "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1920&q=85",
  },
  {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85",
  },
];

export function Hero() {
  return (
    <section className="w-full bg-white px-4 pt-4 sm:px-6 lg:px-10">
      <div className="relative mx-auto h-[500px] max-w-7xl overflow-hidden rounded-2xl bg-[#05060a] text-white">
        <MorphSlider
          items={heroSlides}
          transition="melt"
          intensity={0.55}
          aberration={0.35}
          drift={0.4}
          overlayColor="#05060a"
          duration={1.1}
          ease="power2.inOut"
          scale={2.4}
          autoplay
          autoplayDelay={4}
          loop
          radius={16}
          showCaptions={false}
          showControls
          showIndicators
        >
          {/* Legibility overlay */}
          <div
            className="absolute inset-0 bg-linear-to-r from-[#05060a]/95 via-[#05060a]/75 to-[#05060a]/15"
            aria-hidden="true"
          />

          {/* Foreground Content */}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center pb-20 pl-6 pr-6 sm:pb-0 sm:pl-24 sm:pr-20 lg:pl-28 lg:pr-24">
            <div className="max-w-xl">
              <ScrollReveal variant="fade-up" delayMs={50}>
                <h1 className="text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.2]">
                  Invest your money
                  <br />
                  in the Stock market
                </h1>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delayMs={180}>
                <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-[15px] sm:leading-6">
                  Get insights from millions of investors, creators, and
                  analysts.
                  <br className="hidden sm:inline" /> Sign up now and get your
                  first investment on us.
                </p>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delayMs={300}>
                <div className="mt-6 flex items-center">
                  <Link
                    href="/stocks"
                    className="pointer-events-auto rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Button className="h-10 rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white hover:bg-[#1D4ED8] cursor-pointer">
                      Explore Stocks
                    </Button>
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </MorphSlider>
      </div>
    </section>
  );
}
