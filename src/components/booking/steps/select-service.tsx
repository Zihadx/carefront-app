"use client";

import { BrandImage } from "@/components/brand/shared/brand-image";
import { useBookingTheme } from "@/components/booking/booking-theme";
import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { OptionList } from "@/components/booking/option-list";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setService, setStep } from "@/lib/store/booking-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

export function SelectServiceStep() {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  const serviceId = useAppSelector((state) => state.booking.serviceId);
  const theme = useBookingTheme();

  return (
    <BookingStepShell kicker="Step 1" title="What would you like to book?" description="Choose a service to get started.">
      <OptionList
        layout={theme.key === "default" ? "list" : "grid"}
        selectedId={serviceId}
        onSelect={(id) => {
          dispatch(setService(id));
          dispatch(setStep(1));
        }}
        options={practice.services.map((s) => ({
          id: s.id,
          title: s.name,
          description: s.startingInvestment ? s.description : s.description,
          badge: s.startingInvestment,
          media: theme.serviceImage(s.id) ? (
            <>
              <BrandImage asset={theme.serviceImage(s.id)!} width={700} className="absolute inset-0 transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
            </>
          ) : undefined,
        }))}
      />
    </BookingStepShell>
  );
}
