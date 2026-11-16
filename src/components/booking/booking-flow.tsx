"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

import { Container } from "@/components/ui/container";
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
    <Container width="narrow" className="py-14 lg:py-20">
      {!submitted && (
        <div className="mb-10">
          <BookingStepper current={step} />
        </div>
      )}
      <StepComponent />
    </Container>
  );
}
