"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type PoseStep = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  note: string;
  imageSrc: string;
  imageAlt: string;
};

const POSE_STEPS: PoseStep[] = [
  {
    id: "architect",
    eyebrow: "01 / The Architect",
    title: "Bridging logic and aesthetic.",
    body: "I am Muhammad Salman Khan. I construct high-performance digital ecosystems where structure and feeling carry equal weight.",
    note: "Next.js / Node.js / Cloud / Laravel / CMS",
    imageSrc: "/poses/hero.webp",
    imageAlt: "Portrait of Muhammad Salman Khan, hero pose",
  },
  {
    id: "craft",
    eyebrow: "02 / The Craft",
    title: "Built with rigor, finished with care.",
    body: "My practice is defined by scalable engineering and a relentless pursuit of intuitive experiences. We don't just write code; we design structural elegance.",
    note: "Solving real problems with creative tech",
    imageSrc: "/poses/between.png",
    imageAlt: "Portrait of Muhammad Salman Khan, candid working pose",
  },
  {
    id: "collaboration",
    eyebrow: "03 / The Collaboration",
    title: "Ideas, shaped into something real.",
    body: "Whether you have a specific project in mind or just want to explore possibilities, I bring the same clarity and craft to every collaboration.",
    note: "Worldwide, remote-first",
    imageSrc: "/poses/contact-us.png",
    imageAlt: "Portrait of Muhammad Salman Khan, welcoming pose",
  },
];

function clampIndex(value: number, length: number) {
  if (length <= 0) return 0;
  return Math.min(length - 1, Math.max(0, value));
}

function indexFromProgress(progress: number, length: number) {
  // Map 0..1 evenly across N steps. Clamp at the end so progress=1 selects the last step.
  const clamped = Math.min(0.999999, Math.max(0, progress));
  return clampIndex(Math.floor(clamped * length), length);
}

export default function ScrollPoseSwap() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = indexFromProgress(latest, POSE_STEPS.length);
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const handleStepClick = useCallback(
    (index: number) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const scrollable = section.offsetHeight - window.innerHeight;

      // If there's no scroll range (short section), just scroll the section into view.
      if (scrollable <= 1) {
        section.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
        return;
      }

      // Aim for the middle of the step's progress segment so the chosen step is active.
      const targetProgress = (index + 0.5) / POSE_STEPS.length;
      const top = sectionTop + targetProgress * scrollable;

      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion]
  );

  const steps = POSE_STEPS;

  return (
    <div
      ref={sectionRef}
      aria-label="About journey with portrait poses"
      className="relative w-full"
    >
      {/* Desktop: sticky portrait + scrolling content */}
      <div className="hidden md:grid md:grid-cols-12 md:gap-10 lg:gap-16">
        {/* Sticky portrait column */}
        <div className="md:col-span-5 lg:col-span-5">
          <div className="sticky top-20">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl ring-1 ring-white/10">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: index === activeIndex ? 1 : 0 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.35, ease: "easeOut" }
                  }
                  style={{ pointerEvents: index === activeIndex ? "auto" : "none" }}
                  aria-hidden={index !== activeIndex}
                >
                  <Image
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    fill
                    priority
                    loading="eager"
                    sizes="(min-width: 1024px) 38vw, (min-width: 768px) 42vw, 100vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              ))}

              {/* Subtle vignette for legibility / matte finish */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
                aria-hidden="true"
              />
            </div>

            {/* Step indicator */}
            <div className="mt-5 flex items-center gap-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(steps.length).padStart(2, "0")}
              </span>
              <div className="flex gap-2" aria-hidden="true">
                {steps.map((step, index) => (
                  <span
                    key={step.id}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "w-8 bg-primary"
                        : "w-3 bg-foreground/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling content column */}
        <div className="md:col-span-7 lg:col-span-7">
          <div className="flex flex-col">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepClick(index)}
                  aria-pressed={isActive}
                  aria-label={`Show ${step.eyebrow.replace(/^\d+\s*\/\s*/, "")}`}
                  className="group flex min-h-[48vh] flex-col justify-center border-t border-foreground/10 py-12 text-left first:border-t-0 first:pt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background lg:min-h-[58vh] lg:py-16"
                >
                  <div className="flex items-start gap-6">
                    <span
                      className={`pt-1 text-xs font-mono tracking-[0.25em] transition-colors duration-300 ${
                        isActive ? "text-primary" : "text-muted-foreground/60"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="space-y-5">
                      <p
                        className={`text-xs font-black uppercase tracking-[0.35em] transition-colors duration-300 ${
                          isActive ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {step.eyebrow.replace(/^\d+\s*\/\s*/, "")}
                      </p>

                      <h3
                        className={`font-serif text-3xl leading-[1.05] tracking-tight transition-colors duration-300 md:text-4xl lg:text-5xl ${
                          isActive ? "text-foreground" : "text-muted-foreground/50"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={`max-w-xl font-serif text-base leading-relaxed transition-colors duration-300 md:text-lg ${
                          isActive ? "text-muted-foreground" : "text-muted-foreground/45"
                        }`}
                      >
                        {step.body}
                      </p>

                      <p
                        className={`flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] transition-colors duration-300 ${
                          isActive ? "text-foreground/80" : "text-muted-foreground/40"
                        }`}
                      >
                        <span
                          className={`h-px w-8 transition-colors duration-300 ${
                            isActive ? "bg-primary/60" : "bg-foreground/15"
                          }`}
                          aria-hidden="true"
                        />
                        {step.note}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile: compact portrait paired with each step (no tall scroll lock) */}
      <div className="flex flex-col gap-10 md:hidden">
        {steps.map((step, index) => (
          <article
            key={step.id}
            className="border-t border-foreground/10 pt-8 first:border-t-0 first:pt-0"
          >
            <div className="mb-5 flex items-end gap-4">
              <div className="relative aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-white/10 sm:w-32">
                <Image
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  fill
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="128px"
                  className="object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0 pb-1">
                <p className="text-[11px] font-mono tracking-[0.25em] text-primary/80">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">
                  {step.eyebrow.replace(/^\d+\s*\/\s*/, "")}
                </p>
              </div>
            </div>

            <h3 className="font-serif text-2xl leading-[1.1] tracking-tight text-foreground sm:text-3xl">
              {step.title}
            </h3>
            <p className="mt-4 max-w-xl font-serif text-base leading-relaxed text-muted-foreground">
              {step.body}
            </p>
            <p className="mt-5 flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-foreground/75">
              <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
              {step.note}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
