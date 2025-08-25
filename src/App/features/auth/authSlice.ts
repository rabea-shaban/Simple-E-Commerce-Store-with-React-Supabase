import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type SessionT = {
  access_token: string;
  user: { id: string; email?: string | null };
} | null;

type AuthState = { session: SessionT };
const initial: AuthState = { session: null };

const slice = createSlice({
  name: "auth",
  initialState: initial,
  reducers: {
    setSession: (s, a: PayloadAction<SessionT>) => {
      s.session = a.payload;
    },
    clearSession: (s) => {
      s.session = null;
    },
  },
});

export const { setSession, clearSession } = slice.actions;
export default slice.reducer;
