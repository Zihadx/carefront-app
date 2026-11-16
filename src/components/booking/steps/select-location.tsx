"use client";

import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { OptionList } from "@/components/booking/option-list";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setLocation, setStep } from "@/lib/store/booking-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export function SelectLocationStep() {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  const providerId = useAppSelector((state) => state.booking.providerId);
  const locationId = useAppSelector((state) => state.booking.locationId);

  const chosenProvider = practice.providers.find((p) => p.id === providerId);
  const eligibleLocations = chosenProvider
    ? practice.locations.filter((l) => chosenProvider.locationIds.includes(l.id))
    : practice.locations;

  const options = [
    {
      id: "no-preference",
      title: "No preference",
      description: "Show me the closest available location.",
    },
    ...eligibleLocations.map((l) => ({
      id: l.id,
      title: l.name,
      description: `${l.addressLine}, ${l.city}`,
    })),
  ];

  return (
    <BookingStepShell
      title="Which location works for you?"
      onBack={() => dispatch(setStep(2))}
    >
      <OptionList
        selectedId={locationId}
        onSelect={(id) => {
          dispatch(setLocation(id));
          dispatch(setStep(4));
        }}
        options={options}
      />
    </BookingStepShell>
  );
}
