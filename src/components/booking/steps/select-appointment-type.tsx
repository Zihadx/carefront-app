"use client";

import { ClipboardCheck, RotateCcw, Video } from "lucide-react";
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
      icon: ClipboardCheck,
      id: terminology.appointmentTypeLabel,
      title: terminology.appointmentTypeLabel,
      description: "The standard visit for this service.",
    },
    {
      icon: RotateCcw,
      id: "Follow-up",
      title: "Follow-up",
      description: "For an existing, ongoing course of care.",
    },
    {
      icon: Video,
      id: "Virtual Consultation",
      title: "Virtual Consultation",
      description: "A video call — useful for an initial discussion before an in-person visit.",
    },
  ];

  return (
    <BookingStepShell
      kicker="Step 2"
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
        options={options.map(({ icon: Icon, ...o }) => ({
          ...o,
          leading: (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
          ),
        }))}
      />
    </BookingStepShell>
  );
}
