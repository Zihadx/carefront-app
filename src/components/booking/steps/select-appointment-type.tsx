"use client";

import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { OptionList } from "@/components/booking/option-list";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setAppointmentType, setStep } from "@/lib/store/booking-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

/**
 * The specialty's primary appointment type (brief §03/§38, e.g.
 * "Assessment" for physiotherapy) leads the list, followed by two options
 * that apply across every specialty — a practice-agnostic set rather than
 * hardcoding "Consultation, Assessment, Follow-up..." verbatim regardless
 * of what's actually being booked.
 */
export function SelectAppointmentTypeStep() {
  const dispatch = useAppDispatch();
  const { terminology } = useCurrentPractice();
  const appointmentType = useAppSelector((state) => state.booking.appointmentType);

  const options = [
    {
      id: terminology.appointmentTypeLabel,
      title: terminology.appointmentTypeLabel,
      description: "The standard visit for this service.",
    },
    {
      id: "Follow-up",
      title: "Follow-up",
      description: "For an existing, ongoing course of care.",
    },
    {
      id: "Virtual Consultation",
      title: "Virtual Consultation",
      description: "A video call — useful for an initial discussion before an in-person visit.",
    },
  ];

  return (
    <BookingStepShell
      title="What kind of visit?"
      description="This helps us set aside the right amount of time."
      onBack={() => dispatch(setStep(0))}
    >
      <OptionList
        selectedId={appointmentType}
        onSelect={(id) => {
          dispatch(setAppointmentType(id));
          dispatch(setStep(2));
        }}
        options={options}
      />
    </BookingStepShell>
  );
}
