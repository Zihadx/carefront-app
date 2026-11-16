import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { DEFAULT_PRACTICE_SLUG } from "@/data/practices";

interface PracticeState {
  selectedSlug: string;
}

const initialState: PracticeState = {
  selectedSlug: DEFAULT_PRACTICE_SLUG,
};

const practiceSlice = createSlice({
  name: "practice",
  initialState,
  reducers: {
    setSelectedPractice(state, action: PayloadAction<string>) {
      state.selectedSlug = action.payload;
    },
  },
});

export const { setSelectedPractice } = practiceSlice.actions;
export default practiceSlice.reducer;
