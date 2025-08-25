// App/Store.ts
import { configureStore } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

import authReducer from "./features/auth/authSlice"; // لو عندك
import cartReducer from "./features/Cart/CartSlice";
import { productsApiSlice } from "./features/products/productsApi";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    [productsApiSlice.reducerPath]: productsApiSlice.reducer,
  },
  middleware: (gDM) =>
    gDM({ serializableCheck: false }).concat(productsApiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Hooks جاهزة
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;
