// main.tsx / index.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import store from "./App/Store";
import "./index.css";

// (اختياري لكن مُستحسن) اربط جلسة Supabase لو عندك authSlice
// لو ما عندكش authSlice، احذف الجزء ده
import { setSession } from "./App/features/auth/authSlice"; // تأكد من وجوده
import { supabase } from "./lib/supabase";

// جِيب الجلسة أول مرة
supabase.auth.getSession().then(({ data }) => {
  const s = data.session
    ? {
        access_token: data.session.access_token,
        user: { id: data.session.user.id, email: data.session.user.email },
      }
    : null;
  store.dispatch(setSession(s));
});

// اسمع أي تغيّر في الجلسة (تسجيل/خروج/تجديد)
supabase.auth.onAuthStateChange((_event, session) => {
  const s = session
    ? {
        access_token: session.access_token,
        user: { id: session.user.id, email: session.user.email },
      }
    : null;
  store.dispatch(setSession(s));
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
