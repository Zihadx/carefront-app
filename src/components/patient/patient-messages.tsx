"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, MessageSquare } from "lucide-react";

import { cn } from "@/lib/utils";
import { Display, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/ui/empty-state";
import { useCurrentPractice } from "@/lib/store/use-current-practice";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { addMessage, markThreadRead } from "@/lib/store/patient-portal-slice";
import { getPatientDemo } from "@/data/patient-demo";
import { isThreadUnread } from "@/lib/patient-portal";
import type { MessageThread, PatientMessage } from "@/lib/validation/patient";

const MAX_LENGTH = 1000;

/**
 * A lightweight secure-message *prototype*: conversation list, thread,
 * composer, unread state. Not real-time and not transmitted anywhere — a
 * sent message is appended to session state, and a single clearly-labelled
 * demo acknowledgement follows so the composer feels alive without
 * pretending a clinician replied. Messages are for non-urgent questions;
 * the composer says so and points to `/emergency` for anything urgent.
 */
export function PatientMessages() {
  const { practice } = useCurrentPractice();
  const dispatch = useAppDispatch();
  const record = getPatientDemo(practice.id);
  const { readThreads, sentMessages } = useAppSelector((s) => s.patientPortal);

  // Local UI state only — a thread id is an opaque fixture id, but there's
  // no reason for it to live in the URL either.
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = record.messageThreads.find((t) => t.id === activeId) ?? null;

  function open(thread: MessageThread) {
    setActiveId(thread.id);
    dispatch(markThreadRead(thread.id));
  }

  return (
    <div>
      <Display size="md" as="h1">
        Messages
      </Display>

      {record.messageThreads.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No messages yet."
          description="Conversations with your care team will appear here."
          className="mt-8"
        />
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
          {/* On mobile, list and thread are one-at-a-time: opening a thread replaces the list, with an explicit way back. */}
          <div className={cn(active && "hidden lg:block")}>
            <ul aria-label="Conversations">
              {record.messageThreads.map((thread) => {
                const unread = isThreadUnread(thread, readThreads);
                const sender = practice.providers.find((p) => p.id === thread.providerId)?.name ?? "Care team";
                const isActive = thread.id === activeId;
                return (
                  <li key={thread.id} className="border-t border-border last:border-b">
                    <button
                      type="button"
                      onClick={() => open(thread)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "flex w-full items-start gap-3 py-4 text-left transition-colors",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                        isActive && "bg-muted/60"
                      )}
                    >
                      <span
                        className={cn("mt-2 size-2 shrink-0 rounded-full", unread ? "bg-accent" : "bg-transparent")}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className={cn("block truncate text-[0.9375rem]", unread ? "font-medium text-foreground" : "text-foreground")}>
                          {thread.subject}
                          {unread && <span className="sr-only"> (unread)</span>}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">{sender}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={cn(!active && "hidden lg:block")}>
            {active ? (
              <Thread
                key={active.id}
                thread={active}
                sent={sentMessages[active.id] ?? []}
                onBack={() => setActiveId(null)}
                senderName={practice.providers.find((p) => p.id === active.providerId)?.name ?? "Care team"}
              />
            ) : (
              <Text tone="muted">Select a conversation to read it.</Text>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Thread({
  thread,
  sent,
  senderName,
  onBack,
}: {
  thread: MessageThread;
  sent: PatientMessage[];
  senderName: string;
  onBack: () => void;
}) {
  const dispatch = useAppDispatch();
  const [draft, setDraft] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Clear a pending demo reply if the patient leaves the thread first.
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const messages = [...thread.messages, ...sent];
  const trimmed = draft.trim();

  function send() {
    if (!trimmed) return;
    const n = sent.length;
    dispatch(
      addMessage({
        threadId: thread.id,
        message: { id: `${thread.id}-sent-${n}`, from: "patient", body: trimmed, sentAtLabel: "Just now" },
      })
    );
    setDraft("");
    const t = setTimeout(() => {
      dispatch(
        addMessage({
          threadId: thread.id,
          message: {
            id: `${thread.id}-ack-${n}`,
            from: "practice",
            body: "Thanks — your message has been received. (Automatic demo reply: no one at a real practice has seen this.)",
            sentAtLabel: "Just now",
          },
        })
      );
    }, 1200);
    timers.current.push(t);
  }

  return (
    <div>
      <Button variant="ghost" size="sm" className="-ml-3 mb-4 lg:hidden" onClick={onBack}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        All messages
      </Button>
      <h2 className="font-display text-2xl text-foreground">{thread.subject}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{senderName}</p>

      <ul className="mt-8 flex flex-col gap-5" aria-live="polite" aria-label="Messages in this conversation">
        {messages.map((m) => (
          <li key={m.id} className={cn("flex flex-col", m.from === "patient" ? "items-end" : "items-start")}>
            <div
              className={cn(
                "max-w-[85%] rounded-lg px-4 py-3 text-[0.9375rem]",
                m.from === "patient" ? "bg-accent text-accent-foreground" : "bg-surface text-foreground border border-border"
              )}
            >
              {m.body}
            </div>
            <span className="mt-1 text-xs text-muted-foreground">
              {m.from === "patient" ? "You" : senderName} · {m.sentAtLabel}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-8 border-t border-border pt-6">
        <Label htmlFor="composer">Reply</Label>
        <Textarea
          id="composer"
          className="mt-2"
          value={draft}
          maxLength={MAX_LENGTH}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a message to your care team"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <Text size="xs" tone="muted" className="max-w-md">
            For non-urgent questions only. If this is urgent, call the practice — in an emergency, call 911.
            Please don&apos;t include sensitive details in this demo.
          </Text>
          <Button onClick={send} disabled={!trimmed}>
            Send message
          </Button>
        </div>
      </div>
    </div>
  );
}
