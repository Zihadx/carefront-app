"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppSelector } from "@/lib/store/hooks";
import { getPatientDemo } from "@/data/patient-demo";
import { countUnread } from "@/lib/patient-portal";
import { signOutAction } from "@/app/auth/actions";

const SECTIONS = [
  { label: "Overview", href: "/patient" },
  { label: "Appointments", href: "/patient/appointments" },
  { label: "Treatment", href: "/patient/treatment" },
  { label: "Payments", href: "/patient/payments" },
  { label: "Messages", href: "/patient/messages" },
] as const;

/**
 * The dedicated Patient Portal chrome (brief M22: "a dedicated patient
 * experience," not the marketing site and not the admin dashboard). A quiet
 * top bar — practice name, a way back to the public site, sign out — over a
 * single row of section tabs. On mobile the tabs scroll horizontally in
 * place rather than collapsing into a second hamburger menu: five short
 * labels is exactly the case where a scrollable tab strip is the more
 * direct pattern, and the active tab scrolls into view.
 */
export function PatientShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { practice } = useCurrentPractice();
  const readThreads = useAppSelector((s) => s.patientPortal.readThreads);
  const unread = countUnread(getPatientDemo(practice.id), readThreads);

  return (
    <div className="flex flex-1 flex-col bg-background">
      <div className="border-b border-border bg-surface">
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-lg font-medium text-foreground">{practice.name}</span>
              <span className="hidden text-xs uppercase tracking-wide text-muted-foreground sm:inline">
                Patient portal
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm">
                <Link href="/">Back to site</Link>
              </Button>
              <form action={signOutAction}>
                <Button type="submit" variant="outline" size="sm">
                  Sign out
                </Button>
              </form>
            </div>
          </div>

          <nav aria-label="Patient portal" className="-mb-px overflow-x-auto">
            <ul className="flex min-w-max gap-6">
              {SECTIONS.map((section) => {
                const active =
                  section.href === "/patient" ? pathname === "/patient" : pathname.startsWith(section.href);
                return (
                  <li key={section.href}>
                    <Link
                      href={section.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-2 border-b-2 py-3 text-sm font-medium transition-colors",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm",
                        active
                          ? "border-accent text-foreground"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {section.label}
                      {section.href === "/patient/messages" && unread > 0 && (
                        <span className="inline-flex size-5 items-center justify-center rounded-full bg-accent text-[0.6875rem] text-accent-foreground">
                          <span className="sr-only">{unread} unread, </span>
                          <span aria-hidden="true">{unread}</span>
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Container>
      </div>

      <Container className="flex-1 py-10 lg:py-14">
        <p className="mb-8 text-xs text-muted-foreground">Signed in as {email}</p>
        {children}
      </Container>

      <Container className="pb-10">
        <p className="border-t border-border pt-6 text-xs text-muted-foreground">
          Demo portal — all appointments, balances, and messages shown are fictional sample content, and
          nothing you do here is sent to a real practice.
        </p>
      </Container>
    </div>
  );
}
