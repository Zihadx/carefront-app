import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { PatientMessage } from "@/lib/validation/patient";

/**
 * Session-only Patient Portal interactions, layered on top of the static
 * fixture in `@/data/patient-demo` at render time — that fixture is never
 * mutated. Front-end only, same honesty as the booking wizard (M12) and
 * leads (M17): nothing here is sent anywhere or persisted until the
 * Database milestone (M23) gives it a real home. Reloading the page resets
 * it, which is the accurate behavior for a prototype.
 */
interface PatientPortalState {
  /** Appointment ids the patient has clicked "Request reschedule" on. */
  rescheduleRequested: string[];
  /** Thread ids the patient has opened, clearing their unread state. */
  readThreads: string[];
  /** Messages composed this session, by thread id. */
  sentMessages: Record<string, PatientMessage[]>;
}

const initialState: PatientPortalState = {
  rescheduleRequested: [],
  readThreads: [],
  sentMessages: {},
};

const patientPortalSlice = createSlice({
  name: "patientPortal",
  initialState,
  reducers: {
    requestReschedule(state, action: PayloadAction<string>) {
      if (!state.rescheduleRequested.includes(action.payload)) {
        state.rescheduleRequested.push(action.payload);
      }
    },
    markThreadRead(state, action: PayloadAction<string>) {
      if (!state.readThreads.includes(action.payload)) {
        state.readThreads.push(action.payload);
      }
    },
    addMessage(state, action: PayloadAction<{ threadId: string; message: PatientMessage }>) {
      const { threadId, message } = action.payload;
      (state.sentMessages[threadId] ??= []).push(message);
    },
  },
});

export const { requestReschedule, markThreadRead, addMessage } = patientPortalSlice.actions;
export default patientPortalSlice.reducer;
