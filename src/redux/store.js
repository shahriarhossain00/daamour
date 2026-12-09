import { configureStore } from "@reduxjs/toolkit";
import productFilterReducer from "./slices/productFilterSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      productFilter: productFilterReducer,
    },
  });
};
