"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

import { cn } from "@/lib/utils";
import { BookingSummary, BookingSummaryCompact } from "@/components/booking/booking-summary";
import { useBookingTheme } from "@/components/booking/booking-theme";
import { BookingStepper } from "@/components/booking/booking-stepper";
import { SelectServiceStep } from "@/components/booking/steps/select-service";
import { SelectAppointmentTypeStep } from "@/components/booking/steps/select-appointment-type";
import { SelectProviderStep } from "@/components/booking/steps/select-provider";
import { SelectLocationStep } from "@/components/booking/steps/select-location";
import { SelectAvailabilityStep } from "@/components/booking/steps/select-availability";
import { PatientDetailsStep } from "@/components/booking/steps/patient-details-form";
import { ConfirmationStep } from "@/components/booking/steps/confirmation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setService, setProvider, setLocation, setStep } from "@/lib/store/booking-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

const STEP_COMPONENTS = [
  SelectServiceStep,
  SelectAppointmentTypeStep,
  SelectProviderStep,
  SelectLocationStep,
  SelectAvailabilityStep,
  PatientDetailsStep,
  ConfirmationStep,
];

export function BookingFlow() {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  const step = useAppSelector((state) => state.booking.step);
  const submitted = useAppSelector((state) => state.booking.submitted);
  const searchParams = useSearchParams();
  const theme = useBookingTheme();

  // Pre-fill from a linking page (service detail's "Book" CTA, a provider
  // profile's CTA) so the person doesn't re-select what they already told
  // us they wanted. Runs once on mount only.
  const didPrefill = useRef(false);
  useEffect(() => {
    if (didPrefill.current) return;
    didPrefill.current = true;

    const serviceSlug = searchParams.get("service");
    const providerId = searchParams.get("provider");
    const locationId = searchParams.get("location");

    const service = serviceSlug ? practice.services.find((s) => s.slug === serviceSlug) : undefined;
    const provider = providerId ? practice.providers.find((p) => p.id === providerId) : undefined;
    // A location detail page's "Book" CTA (M20) — the id in the query
    // string maps straight to a real location, never resolved to
    // anything if the demo switcher has since changed the active practice.
    const location = locationId ? practice.locations.find((l) => l.id === locationId) : undefined;

    if (service) dispatch(setService(service.id));
    if (provider) dispatch(setProvider(provider.id));
    if (location) dispatch(setLocation(location.id));

    // Skip straight to appointment type if we already know the service.
    if (service) dispatch(setStep(1));
  }, [searchParams, practice, dispatch]);

  const StepComponent = STEP_COMPONENTS[step] ?? SelectServiceStep;

  return (
    <div className={cn("relative isolate overflow-hidden", theme.scope)} style={{ background: theme.backdrop }}>
      {/* drifting ambient light */}
      <div aria-hidden="true" className="booking-orb pointer-events-none absolute -left-24 top-40 -z-10 size-72 rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden="true" className="booking-orb pointer-events-none absolute -right-24 bottom-20 -z-10 size-80 rounded-full bg-accent/10 blur-3xl [animation-delay:-4s]" />

      {submitted ? (
        <StepComponent />
      ) : (
        <div className="mx-auto w-full max-w-[1180px] px-5 py-12 sm:px-8 lg:py-16">
          <header className="mb-10 max-w-2xl">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.26em] text-accent">Book with {practice.name}</p>
            <p className="mt-2 font-display text-lg text-muted-foreground">A few quick choices — about two minutes.</p>
          </header>
          <div className="mb-12 max-w-3xl">
            <BookingStepper current={step} onStepClick={(i) => dispatch(setStep(i))} />
          </div>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            <div className="min-w-0">
              <BookingSummaryCompact />
              <div key={step} className="booking-rise">
                <StepComponent />
              </div>
            </div>
            <div className="lg:sticky lg:top-28">
              <BookingSummary />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
