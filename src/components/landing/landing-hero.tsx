"use client";

import { HeroReveal } from "./reveal";

export function LandingHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-[var(--kp-bg)] px-4 py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, var(--kp-accent-soft), transparent 65%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl -translate-y-6">
        <div className="mx-auto max-w-5xl text-center">
          <HeroReveal delay={80}>
            <h1 className="kp-hero-title text-[var(--kp-text)]">
              Make PDF tasks
              <br />
              <span className="text-[var(--kp-accent)]">simple.</span>
            </h1>
          </HeroReveal>

          <HeroReveal delay={240}>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-[var(--kp-text-muted)] sm:text-lg">
              Merge, compress, convert and manage your PDF documents with simple
              tools designed to get the job done.
            </p>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
}
