import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { PatientDetails } from "@/lib/validation/booking";
import type { AvailabilitySlot } from "@/lib/booking-availability";

/**
 * Booking wizard state — one of the state shapes the brief explicitly
 * calls out as worth being global (§14: "patient booking state"). This
 * lets the flow be entered from many CTAs across the site (hero, header,
 * service detail, provider profile, mobile bar) and resumed mid-flow.
 *
 * IDs are stored as plain strings, not resolved objects, and every step
 * component re-resolves them against the *current* practice on render.
 * If the demo practice switcher changes the active practice mid-flow, a
 * stale id simply resolves to nothing and that step shows as unselected
 * again — self-healing rather than crashing on a reference to a practice
 * that no longer applies.
 */
export type ProviderChoice = string | "no-preference";
export type LocationChoice = string | "no-preference";

interface BookingState {
  step: number;
  serviceId: string | null;
  appointmentType: string | null;
  providerId: ProviderChoice | null;
  locationId: LocationChoice | null;
  slot: AvailabilitySlot | null;
  patientDetails: PatientDetails | null;
  submitted: boolean;
}

const initialState: BookingState = {
  step: 0,
  serviceId: null,
  appointmentType: null,
  providerId: null,
  locationId: null,
  slot: null,
  patientDetails: null,
  submitted: false,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setStep(state, action: PayloadAction<number>) {
      state.step = action.payload;
    },
    setService(state, action: PayloadAction<string>) {
      state.serviceId = action.payload;
    },
    setAppointmentType(state, action: PayloadAction<string>) {
      state.appointmentType = action.payload;
    },
    setProvider(state, action: PayloadAction<ProviderChoice>) {
      state.providerId = action.payload;
    },
    setLocation(state, action: PayloadAction<LocationChoice>) {
      state.locationId = action.payload;
    },
    setSlot(state, action: PayloadAction<AvailabilitySlot>) {
      state.slot = action.payload;
    },
    setPatientDetails(state, action: PayloadAction<PatientDetails>) {
      state.patientDetails = action.payload;
    },
    submitBooking(state) {
      state.submitted = true;
    },
    resetBooking() {
      return initialState;
    },
  },
});

export const {
  setStep,
  setService,
  setAppointmentType,
  setProvider,
  setLocation,
  setSlot,
  setPatientDetails,
  submitBooking,
  resetBooking,
} = bookingSlice.actions;
export default bookingSlice.reducer;
