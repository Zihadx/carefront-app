import { configureStore } from "@reduxjs/toolkit";

import practiceReducer from "@/lib/store/practice-slice";
import bookingReducer from "@/lib/store/booking-slice";
import conciergeReducer from "@/lib/store/concierge-slice";
import leadsReducer from "@/lib/store/leads-slice";
import patientPortalReducer from "@/lib/store/patient-portal-slice";

/**
 * Redux Toolkit is used only for state that genuinely needs to be global
 * (brief §14): the selected demo practice, the booking wizard, the AI
 * concierge conversation, and now captured leads and session-only Patient Portal interactions — the first three are
 * named directly in the brief as good candidates, and leads follow the
 * same reasoning as booking (§14/§40): captured once, needed by future
 * milestones (M26's Lead CRM) regardless of which page is active.
 */
export function makeStore() {
  return configureStore({
    reducer: {
      practice: practiceReducer,
      booking: bookingReducer,
      concierge: conciergeReducer,
      leads: leadsReducer,
      patientPortal: patientPortalReducer,
    },
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
