"use client";

import { use } from "react";
import Link from "next/link";
import { SearchX } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ServiceDetailTemplate } from "@/components/services/service-detail-template";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export default function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = use(params);
  const { practice } = useCurrentPractice();

  const service = practice.services.find((s) => s.slug === slug);

  /**
   * The demo practice switcher means you can be viewing a dental service
   * and switch to the physiotherapy practice, which doesn't offer it. A
   * hard 404 would be wrong here — the URL is valid, it's the active
   * practice that changed — so explain what happened and offer a way back.
   */
  if (!service) {
    return (
      <main>
        <Container className="py-20">
          <EmptyState
            icon={SearchX}
            title="This service isn't offered by the practice you're viewing."
            description={`${practice.name} doesn't list this service. Browse what they do offer, or switch demo practices from the bar at the top.`}
            action={
              <Button asChild size="sm">
                <Link href="/services">Browse services</Link>
              </Button>
            }
          />
        </Container>
      </main>
    );
  }

  return <ServiceDetailTemplate service={service} />;
}
