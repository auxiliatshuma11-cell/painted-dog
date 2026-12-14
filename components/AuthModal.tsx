"use client";

import { createContext, useActionState, useCallback, useContext, useEffect, useState } from "react";
import { login, register } from "@/app/actions/auth";

type Mode = "login" | "register";

const AuthModalContext = createContext<{ open: (mode: Mode) => void }>({ open: () => {} });

export const useAuthModal = () => useContext(AuthModalContext);

const field =
  "w-full rounded-2xl border border-stone-300 bg-white px-5 py-4 text-stone-900 outline-none focus:border-ember focus:ring-4 focus:ring-ember/15";

function ModalForm({ mode, onSwitch }: { mode: Mode; onSwitch: () => void }) {
  const isLogin = mode === "login";
  const [state, action, pending] = useActionState(isLogin ? login : register, undefined);

  return (
    <>
      <h2 className="text-3xl font-bold text-stone-900">{isLogin ? "Welcome back" : "Join the pack"}</h2>
      <p className="mt-1 text-stone-600">
        {isLogin ? "Log in to your account." : "Create an account to get involved."}
      </p>

      <form action={action} className="mt-6 space-y-4">
        {!isLogin && <input name="name" placeholder="Full name" className={field} required autoFocus />}
        <input name="email" type="email" placeholder="Email" className={field} required autoFocus={isLogin} />
        <input
          name="password"
          type="password"
          placeholder="Password"
          minLength={isLogin ? undefined : 8}
          className={field}
          required
        />
        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
        <button
          disabled={pending}
          className="w-full rounded-full bg-ember py-3 font-semibold text-white transition hover:bg-savanna disabled:opacity-60"
        >
          {pending ? "Please wait..." : isLogin ? "Log in" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone-600">
        {isLogin ? "New here? " : "Already have an account? "}
        <button type="button" onClick={onSwitch} className="font-semibold text-savanna hover:underline">
          {isLogin ? "Sign up" : "Log in"}
        </button>
      </p>
    </>
  );
}

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode | null>(null);
  const open = useCallback((m: Mode) => setMode(m), []);
  const close = useCallback(() => setMode(null), []);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mode, close]);

  return (
    <AuthModalContext.Provider value={{ open }}>
      {children}

      {mode && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-xl text-stone-500 hover:bg-stone-100"
            >
              ×
            </button>
            <ModalForm
              key={mode}
              mode={mode}
              onSwitch={() => setMode(mode === "login" ? "register" : "login")}
            />
          </div>
        </div>
      )}
    </AuthModalContext.Provider>
  );
}
