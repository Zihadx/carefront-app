import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { LeadQualification } from "@/lib/validation/lead";
import type { LeadScore } from "@/lib/ai/lead-scoring";

export interface Lead {
  id: string;
  qualification: LeadQualification;
  serviceInterest?: string;
  /** Always "ai-concierge" until other capture points exist (a contact form, etc). */
  source: "ai-concierge";
  score: LeadScore;
  createdAt: string;
}

/**
 * Captured leads. Front-end only, like the booking wizard in M12 — there
 * is no backend to persist these until the Database milestone (M23), and
 * no CRM to manage them until M26. Stored in Redux now so this session's
 * leads survive navigation and are ready for those later milestones to
 * read from, rather than needing this capture mechanism rebuilt then.
 */
interface LeadsState {
  leads: Lead[];
}

const initialState: LeadsState = { leads: [] };

const leadsSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {
    addLead(state, action: PayloadAction<Lead>) {
      state.leads.push(action.payload);
    },
  },
});

export const { addLead } = leadsSlice.actions;
export default leadsSlice.reducer;
