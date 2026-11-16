"use client";

import Link from "next/link";
import { Phone } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Emergency Care", href: "/emergency" },
];

export function SiteFooter() {
  const { practice, terminology } = useCurrentPractice();
  const year = new Date().getFullYear();

  return (
    <footer data-surface="dark">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg text-foreground">{practice.name}</p>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">{practice.description}</p>
            <a
              href={`tel:${practice.phone.replace(/[^+\d]/g, "")}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-foreground hover:text-accent"
            >
              <Phone className="size-4" aria-hidden="true" />
              {practice.phone}
            </a>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">Explore</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {practice.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">Legal</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              {terminology.appointmentTypeLabel}s are subject to availability.
            </p>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {practice.name}. This is a demo product — all practice, provider, and
            review content shown is fictional and for demonstration purposes only.
          </p>
          <p>Not a substitute for professional medical advice.</p>
        </div>
      </Container>
    </footer>
  );
}
