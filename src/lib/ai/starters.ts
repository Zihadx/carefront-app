import type { PracticeConfig } from "@/types/practice";

/** Conversation starters that react to where the visitor is on the site. */
export function getStarters(practice: PracticeConfig, pathname: string): string[] {
  const service = pathname.startsWith("/services/")
    ? practice.services.find((s) => `/services/${s.slug}` === pathname)
    : undefined;
  if (service) {
    return [`How much is ${service.name}?`, `Who provides ${service.name}?`, `Where can I get ${service.name}?`, "What should I bring?"];
  }
  if (pathname.startsWith("/pricing")) return ["How can I pay?", "Explore financing", "Do you accept insurance?", "How do memberships and packages work?"];
  if (pathname.startsWith("/providers")) return ["Who is the best fit for me?", "Where are you located?", "Book an appointment"];
  if (pathname.startsWith("/locations")) return ["What are your opening hours?", "Where is parking?", "Is it step-free?"];
  const first = practice.services[0];
  return [`How much is ${first.name}?`, "Find a service", "Do you accept insurance?", "How do I cancel an appointment?"];
}
