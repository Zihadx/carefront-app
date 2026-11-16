import type { ConciergeMessage, ConciergeMeta } from "@/lib/store/concierge-slice";

/** What every engine (local or Gemini) returns: a message minus its id/role. */
export type ConciergeReply = Omit<ConciergeMessage, "id" | "role">;

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
  meta?: ConciergeMeta;
}

export interface ConciergeRequest {
  practiceSlug: string;
  messages: ChatTurn[];
  /** Page the visitor is on, e.g. /services/veneers — lets answers be contextual. */
  pagePath?: string;
}
