"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  leadQualificationSchema,
  TIMEFRAME_LABELS,
  FINANCING_INTEREST_LABELS,
  type LeadQualification,
} from "@/lib/validation/lead";
import { deriveConversationSignals, scoreLead } from "@/lib/ai/lead-scoring";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { addLead, type Lead } from "@/lib/store/leads-slice";
import { addMessage } from "@/lib/store/concierge-slice";
import { useCurrentPractice } from "@/lib/store/use-current-practice";

let idCounter = 0;
function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}-${idCounter}-${Date.now()}`;
}

/**
 * Qualification flow (brief §40/M17). Reachable from the concierge
 * conversation. On submit, scores the lead using this session's real
 * conversation signals (§41's inputs — intent, timeline, financing
 * interest) and stores it, but shows a warm, plain-language confirmation
 * rather than the "High Intent — 92/100" dashboard treatment — that
 * belongs to the admin lead-intelligence surface in M27, which doesn't
 * exist yet.
 */
export function LeadQualificationDialog({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { practice } = useCurrentPractice();
  const messages = useAppSelector((state) => state.concierge.messages);
  const [open, setOpen] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<LeadQualification>({
    resolver: zodResolver(leadQualificationSchema),
    defaultValues: { contactMethod: "email" },
  });

  const timeframe = useWatch({ control, name: "timeframe" });
  const financingInterest = useWatch({ control, name: "financingInterest" });

  const onSubmit = (values: LeadQualification) => {
    const signals = deriveConversationSignals(messages, practice);
    const score = scoreLead(values, signals);
    const lead: Lead = {
      id: nextId("lead"),
      qualification: values,
      serviceInterest: signals.mentionedServiceId,
      source: "ai-concierge",
      score,
      createdAt: new Date().toISOString(),
    };
    dispatch(addLead(lead));
    setSubmittedLead(lead);

    const serviceName = signals.mentionedServiceId
      ? practice.services.find((s) => s.id === signals.mentionedServiceId)?.name
      : undefined;
    dispatch(
      addMessage({
        id: nextId("lead-confirm"),
        role: "assistant",
        content: `Thanks, ${values.name.split(" ")[0]} — I've passed your details to the care team${
          serviceName ? ` along with your interest in ${serviceName}` : ""
        }. Someone will reach out by ${values.contactMethod} soon.`,
      })
    );
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      // Reset only after the dialog has closed, so the success state
      // doesn't flash back to the empty form during the close animation.
      window.setTimeout(() => {
        setSubmittedLead(null);
        reset();
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        {submittedLead ? (
          <div className="flex flex-col items-center py-4 text-center">
            <CheckCircle2 className="size-10 text-accent" aria-hidden="true" />
            <DialogTitle className="mt-4">You&rsquo;re all set</DialogTitle>
            <Text size="sm" tone="muted" className="mt-2">
              {practice.name} has your details and will be in touch by{" "}
              {submittedLead.qualification.contactMethod}. There&rsquo;s no obligation to go ahead
              with anything.
            </Text>
            <Button className="mt-6" onClick={() => handleOpenChange(false)}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Get in touch</DialogTitle>
              <DialogDescription>
                Share a few details and the care team will follow up directly — no account
                needed.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="lead-name">Full name</Label>
                <Input id="lead-name" invalid={!!errors.name} {...register("name")} />
                {errors.name && (
                  <Text size="xs" tone="danger">
                    {errors.name.message}
                  </Text>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="lead-email">Email</Label>
                  <Input id="lead-email" type="email" invalid={!!errors.email} {...register("email")} />
                  {errors.email && (
                    <Text size="xs" tone="danger">
                      {errors.email.message}
                    </Text>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-phone">Phone</Label>
                  <Input id="lead-phone" type="tel" invalid={!!errors.phone} {...register("phone")} />
                  {errors.phone && (
                    <Text size="xs" tone="danger">
                      {errors.phone.message}
                    </Text>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="lead-timeframe">When are you hoping to start?</Label>
                  <Select
                    value={timeframe}
                    onValueChange={(v) => setValue("timeframe", v as LeadQualification["timeframe"], { shouldValidate: true })}
                  >
                    <SelectTrigger id="lead-timeframe">
                      <SelectValue placeholder="Select a timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(TIMEFRAME_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lead-financing">Interested in financing?</Label>
                  <Select
                    value={financingInterest}
                    onValueChange={(v) =>
                      setValue("financingInterest", v as LeadQualification["financingInterest"], { shouldValidate: true })
                    }
                  >
                    <SelectTrigger id="lead-financing">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(FINANCING_INTEREST_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="lead-notes">Anything else? (optional)</Label>
                <Textarea id="lead-notes" invalid={!!errors.notes} {...register("notes")} />
              </div>

              <Button type="submit" size="lg" className="mt-2">
                Send my details
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
