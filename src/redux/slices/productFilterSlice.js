import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
  sortBy: "most-relevant",
  gender: null,
  families: ["floral"],
};

const productFilterSlice = createSlice({
  name: "productFilter",
  initialState,
  reducers: {
    openFilter: (state) => {
      state.isOpen = true;
    },
    closeFilter: (state) => {
      state.isOpen = false;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setGender: (state, action) => {
      state.gender = action.payload;
    },
    toggleFamily: (state, action) => {
      const family = action.payload;
      state.families = state.families.includes(family)
        ? state.families.filter((item) => item !== family)
        : [...state.families, family];
    },
    clearAll: (state) => {
      state.sortBy = initialState.sortBy;
      state.gender = null;
      state.families = [];
    },
  },
});

export const { openFilter, closeFilter, setSortBy, setGender, toggleFamily, clearAll } =
  productFilterSlice.actions;

export default productFilterSlice.reducer;
