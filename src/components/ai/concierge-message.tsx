import Link from "next/link";
import { Sparkles, AlertCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ConciergeAction, ConciergeMessage as Message } from "@/lib/store/concierge-slice";

export function ConciergeMessageBubble({
  message,
  onQuickReply,
}: {
  message: Message;
  onQuickReply: (prompt: string) => void;
}) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex flex-col gap-2", isUser ? "items-end" : "items-start")}>
      <div className={cn("flex max-w-[85%] items-start gap-2.5", isUser && "flex-row-reverse")}>
        {!isUser && (
          <span
            aria-hidden="true"
            className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-soft-foreground"
          >
            {message.escalation ? (
              <AlertCircle className="size-3.5" />
            ) : (
              <Sparkles className="size-3.5" />
            )}
          </span>
        )}
        <div
          className={cn(
            "rounded-lg px-4 py-2.5 text-[0.9375rem] leading-relaxed",
            isUser
              ? "bg-accent text-accent-foreground"
              : "bg-muted text-foreground"
          )}
        >
          {message.content}
        </div>
      </div>

      {message.suggestedActions && message.suggestedActions.length > 0 && (
        <div className={cn("flex flex-wrap gap-2", !isUser && "pl-[2.375rem]")}>
          {message.suggestedActions.map((action) => (
            <ActionChip key={action.label} action={action} onQuickReply={onQuickReply} />
          ))}
        </div>
      )}
    </div>
  );
}

function ActionChip({
  action,
  onQuickReply,
}: {
  action: ConciergeAction;
  onQuickReply: (prompt: string) => void;
}) {
  const className =
    "rounded-full border border-accent/40 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent-soft-foreground transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  if (action.type === "navigate") {
    return (
      <Link href={action.value} className={className}>
        {action.label}
      </Link>
    );
  }

  return (
    <button type="button" onClick={() => onQuickReply(action.value)} className={className}>
      {action.label}
    </button>
  );
}
