"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { BookingStepShell } from "@/components/booking/booking-step-shell";
import { patientDetailsSchema, type PatientDetails } from "@/lib/validation/booking";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setPatientDetails, setStep } from "@/lib/store/booking-slice";

const CONTACT_METHODS: { value: PatientDetails["contactMethod"]; label: string }[] = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
  { value: "text", label: "Text message" },
];

/**
 * Deliberately minimal (brief §39/§40): name, email, phone, a contact
 * preference, and an optional note. No health questions, and no account
 * creation is required to submit a request.
 */
export function PatientDetailsStep() {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((state) => state.booking.patientDetails);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PatientDetails>({
    resolver: zodResolver(patientDetailsSchema),
    defaultValues: saved ?? { contactMethod: "email" },
  });

  const onSubmit = (values: PatientDetails) => {
    dispatch(setPatientDetails(values));
    dispatch(setStep(6));
  };

  return (
    <BookingStepShell kicker="Step 6" title="Your details"
      description="So the care team can reach you to confirm this request."
      onBack={() => dispatch(setStep(4))}
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        <div className="grid gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" invalid={!!errors.name} {...register("name")} />
          {errors.name && (
            <Text size="xs" tone="danger">
              {errors.name.message}
            </Text>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" invalid={!!errors.email} {...register("email")} />
            {errors.email && (
              <Text size="xs" tone="danger">
                {errors.email.message}
              </Text>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" type="tel" invalid={!!errors.phone} {...register("phone")} />
            {errors.phone && (
              <Text size="xs" tone="danger">
                {errors.phone.message}
              </Text>
            )}
          </div>
        </div>

        <fieldset className="grid gap-2">
          <legend className="text-sm font-medium text-surface-foreground">
            Preferred contact method
          </legend>
          <div className="flex flex-wrap gap-2">
            {CONTACT_METHODS.map((method) => (
              <label
                key={method.value}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 text-sm has-[:checked]:border-accent has-[:checked]:bg-accent-soft has-[:checked]:text-accent-soft-foreground"
              >
                <input
                  type="radio"
                  value={method.value}
                  className="sr-only"
                  {...register("contactMethod")}
                />
                {method.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-2">
          <Label htmlFor="notes">Anything we should know? (optional)</Label>
          <Textarea
            id="notes"
            placeholder="e.g. scheduling constraints, questions for the care team"
            invalid={!!errors.notes}
            {...register("notes")}
          />
          {errors.notes && (
            <Text size="xs" tone="danger">
              {errors.notes.message}
            </Text>
          )}
        </div>

        <Button type="submit" size="lg" className="mt-2 self-start">
          Review request
        </Button>
      </form>
    </BookingStepShell>
  );
}
