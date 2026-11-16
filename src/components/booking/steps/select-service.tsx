"use client";

import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { OptionList } from "@/components/booking/option-list";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setService, setStep } from "@/lib/store/booking-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export function SelectServiceStep() {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  const serviceId = useAppSelector((state) => state.booking.serviceId);

  return (
    <BookingStepShell title="What would you like to book?" description="Choose a service to get started.">
      <OptionList
        selectedId={serviceId}
        onSelect={(id) => {
          dispatch(setService(id));
          dispatch(setStep(1));
        }}
        options={practice.services.map((s) => ({
          id: s.id,
          title: s.name,
          description: s.startingInvestment ?? s.description,
        }))}
      />
    </BookingStepShell>
  );
}
