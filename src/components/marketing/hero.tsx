"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { Container } from "@/components/ui/container";
import { Display, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { TrustStrip } from "@/components/marketing/trust-strip";
import { HeroVisual } from "@/components/marketing/hero-visual";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppDispatch } from "@/lib/store/hooks";
import { openConcierge } from "@/lib/store/concierge-slice";
import { fadeUp, staggerChildren } from "@/lib/motion";

export function Hero() {
  const { practice, terminology } = useCurrentPractice();
  const dispatch = useAppDispatch();
  const prefersReducedMotion = useReducedMotion();

  // With reduced motion, render content in its final state immediately
  // rather than skipping the stagger orchestration awkwardly mid-way.
  const container = prefersReducedMotion ? undefined : staggerChildren(0.12);
  const item = prefersReducedMotion ? undefined : fadeUp;
  const initial = prefersReducedMotion ? undefined : "hidden";
  const animate = prefersReducedMotion ? undefined : "visible";

  return (
    <section className="border-b border-border">
      <Container width="wide" className="py-16 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <motion.div
            initial={initial}
            animate={animate}
            variants={container}
            className="max-w-2xl"
          >
            <motion.div variants={item} className="mb-8 size-36 lg:hidden">
              <HeroVisual className="size-full" />
            </motion.div>

            <motion.div variants={item}>
              <Display size="2xl" as="h1">
                {practice.tagline}
              </Display>
            </motion.div>

            <motion.div variants={item}>
              <Text size="lg" tone="muted" className="mt-6 max-w-xl">
                {practice.heroSupportingText}
              </Text>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/services">Explore Care</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/booking">{terminology.bookingCtaLabel}</Link>
              </Button>
            </motion.div>

            <motion.p variants={item} className="mt-6 text-sm text-muted-foreground">
              Not sure where to start?{" "}
              <button
                type="button"
                onClick={() => dispatch(openConcierge())}
                className="font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
              >
                Ask our AI Concierge
              </button>
            </motion.p>

            <motion.div variants={item} className="mt-14">
              <TrustStrip stats={practice.trustStats} />
            </motion.div>
          </motion.div>

          <div className="relative hidden aspect-square lg:block">
            <HeroVisual className="size-full" />
          </div>
        </div>
      </Container>
    </section>
  );
}
