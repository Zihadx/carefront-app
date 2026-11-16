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

  const options = [
    {
      id: "no-preference",
      title: "No preference",
      description: "Show me the first available appointment.",
    },
    ...eligibleProviders.map((p) => ({
      id: p.id,
      title: p.name,
      description: `${p.title} · ${p.focus}`,
    })),
  ];

  return (
    <BookingStepShell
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
