import { createSlice } from "@reduxjs/toolkit";

const titleSlice = createSlice({
  name: "title",
  initialState: {
    pageTitle: "TasteBudzz",
  },
  reducers: {
    setPageTitle(state, action) {
      state.pageTitle = action.payload;
    },
  },
});

export const { setPageTitle } = titleSlice.actions;
export default titleSlice.reducer;
