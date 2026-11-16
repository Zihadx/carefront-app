"use client";

import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { OptionList } from "@/components/booking/option-list";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setProvider, setStep } from "@/lib/store/booking-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { getServiceIdsForProvider } from "@/data/service-details";

export function SelectProviderStep() {
  const dispatch = useAppDispatch();
  const { practice, terminology } = useCurrentPractice();
  const serviceId = useAppSelector((state) => state.booking.serviceId);
  const providerId = useAppSelector((state) => state.booking.providerId);

  const eligibleProviders = practice.providers.filter((p) =>
    serviceId ? getServiceIdsForProvider(practice.id, p.id).includes(serviceId) : true
  );

  const avatar = (text: string, soft = false) => (
    <span
      className={`flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${soft ? "bg-accent-soft text-accent-soft-foreground" : "bg-accent text-accent-foreground"}`}
    >
      {text}
    </span>
  );
  const initials = (n: string) =>
    n.replace(/^(Dr\.|Prof\.)\s+/i, "").split(/\s+/).slice(0, 2).map((x) => x[0]).join("");

  const options = [
    {
      id: "no-preference",
      title: "No preference",
      description: "Show me the first available appointment.",
      leading: avatar("✦", true),
    },
    ...eligibleProviders.map((p) => ({
      id: p.id,
      title: p.name,
      description: `${p.title} · ${p.focus}`,
      leading: avatar(initials(p.name)),
    })),
  ];

  return (
    <BookingStepShell
      kicker="Step 3"
      title={`Choose a ${terminology.navProvidersLabel.toLowerCase().replace(/s$/, "")}`}
      description="Or skip this if you don’t have a preference."
      onBack={() => dispatch(setStep(1))}
    >
      <OptionList
        selectedId={providerId}
        onSelect={(id) => {
          dispatch(setProvider(id));
          dispatch(setStep(3));
        }}
        options={options}
      />
    </BookingStepShell>
  );
}
