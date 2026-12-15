"use client";
import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import AnimatedContactForm from "./contact-form";
import ScrollPoseSwap from "./scroll-pose-swap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;
const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;
export default function SplitScreenAbout() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  // Parallax effects — disabled for reduced motion
  const contactY = useTransform(scrollYProgress, [0.6, 1], [40, 0]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.3, 0.3, 0]);
  // View triggers
  const contactInView = useInView(contactRef, { once: true, margin: "-10%" });
  // Form focus state for ambient glow
  const [formFocused, setFormFocused] = useState(false);
  return (
    <section
      ref={containerRef}
      id="about"
      className="relative w-full border-t border-foreground/10 bg-background py-12 md:py-40"
    >
      {/* Ambient scroll-linked backdrop — static for reduced motion */}
      <motion.div
        style={prefersReducedMotion ? { opacity: 0.15 } : { opacity: bgOpacity }}
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-primary/5 to-transparent"
        aria-hidden="true"
      />
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        {/* ===== ABOUT / JOURNEY (scroll-synced portrait swap) ===== */}
        <div className="mb-12 md:mb-40">
          <div className="mb-10 md:mb-16">
            <span className="mb-5 block text-xs font-black uppercase tracking-[0.4em] text-muted-foreground">
              The Journey
            </span>
            <h2 className="max-w-3xl font-serif text-4xl leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
              A portrait of{" "}
              <span className="font-light italic text-muted-foreground">
                how I build.
              </span>
            </h2>
          </div>
          <ScrollPoseSwap />
        </div>
        {/* ===== CONTACT SECTION ===== */}
        <motion.div
          ref={contactRef}
          id="contact"
          style={prefersReducedMotion ? {} : { y: contactY }}
          className="relative mt-2 grid grid-cols-1 items-start gap-12 border-t border-foreground/10 pt-24 md:mt-32 md:pt-32 lg:grid-cols-12 lg:gap-20"
        >
          {/* Left: Contact Info */}
          <div className="space-y-10 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
              animate={contactInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: EASE_PREMIUM }}
            >
              <span className="mb-6 block text-xs font-black uppercase tracking-[0.4em] text-muted-foreground">
                Let&apos;s Talk
              </span>
              <h2 className="mb-8 font-serif text-4xl leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
                Ready to <br />
                <span className="font-light italic text-muted-foreground">
                  Collaborate?
                </span>
              </h2>
              <p className="max-w-md font-serif text-base italic leading-relaxed text-muted-foreground md:text-lg">
                Whether you have a specific project in mind or just want to
                explore possibilities, I&apos;m ready to help you build
                something extraordinary.
              </p>
            </motion.div>
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              animate={contactInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: prefersReducedMotion ? 0 : 0.2,
                ease: EASE_SMOOTH,
              }}
              className="space-y-6 pt-4"
            >
              <a
                href="mailto:salmankhanm859@gmail.com"
                className="group flex items-start gap-4 rounded-xl p-4 transition-colors duration-300 hover:bg-foreground/5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="mb-1 font-mono text-sm uppercase text-muted-foreground">
                    Email
                  </p>
                  <p className="font-serif text-lg text-foreground transition-colors duration-300 group-hover:text-primary">
                    salmankhanm859@gmail.com
                  </p>
                </div>
                <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
              </a>
              <div className="group flex items-start gap-4 rounded-xl p-4 transition-colors duration-300 hover:bg-foreground/5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="mb-1 font-mono text-sm uppercase text-muted-foreground">
                    Location
                  </p>
                  <p className="font-serif text-lg text-foreground">
                    Worldwide{" "}
                    <span className="font-normal italic text-muted-foreground">
                      (Remote-First)
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={contactInView ? { opacity: 1 } : {}}
              transition={{ delay: prefersReducedMotion ? 0 : 0.4, duration: 0.6 }}
              className="flex items-center gap-4 pt-6"
            >
              <div className="flex gap-2">
                {[
                  {
                    label: "GitHub",
                    href: "https://github.com/salman053",
                    icon: <Github className="h-4 w-4" />,
                  },
                  {
                    label: "LinkedIn",
                    href: "https://linkedin.com/in/muhammadsalmankhan12",
                    icon: <Linkedin className="h-4 w-4" />,
                  },
                  {
                    label: "Mail",
                    href: "mailto:salmankhanm859@gmail.com",
                    icon: <Mail className="h-4 w-4" />,
                  },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="flex items-center gap-1 rounded-md border border-foreground/15 px-3 py-1.5 font-mono text-sm uppercase tracking-wider text-muted-foreground transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    {social.icon}
                    {social.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
          {/* Right: Glassmorphic Form Container */}
          <motion.div
            className="relative lg:col-span-7"
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 40 }}
            animate={contactInView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.9,
              delay: prefersReducedMotion ? 0 : 0.3,
              ease: EASE_PREMIUM,
            }}
          >
            {/* Ambient glow behind form */}
            <motion.div
              className="absolute -inset-1 rounded-[2.25rem] bg-gradient-to-r from-primary/20 via-primary/10 to-transparent opacity-0 blur-xl"
              animate={{ opacity: formFocused ? 0.6 : 0 }}
              transition={{ duration: 0.4 }}
              aria-hidden="true"
            />
            <div
              className={`relative rounded-[2rem] border p-6 transition-all duration-500 md:p-10 ${formFocused
                  ? "border-primary/40 bg-background/80 shadow-[0_8px_32px_rgba(var(--primary),0.15)]"
                  : "border-foreground/10 bg-muted/30 backdrop-blur-sm"
                }`}
            >
              <div className="mb-8 flex items-center justify-between">
                <h3 className="font-serif text-2xl text-foreground md:text-3xl">
                  Send a Message
                </h3>
                <motion.div
                  animate={{ rotate: formFocused ? 180 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-muted-foreground"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </motion.div>
              </div>
              {/* Form with focus tracking */}
              <div
                onFocus={() => setFormFocused(true)}
                onBlur={() => setFormFocused(false)}
              >
                <AnimatedContactForm />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
