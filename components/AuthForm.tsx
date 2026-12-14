"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/lib/types";

type Props = {
  mode: "login" | "register";
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  title?: string;
  subtitle?: string;
};

const field =
  "w-full rounded-2xl border border-stone-300 bg-white px-5 py-4 outline-none transition focus:border-ember focus:ring-4 focus:ring-ember/15";

export default function AuthForm({ mode, action, title, subtitle }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const isLogin = mode === "login";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bush px-5 py-16">
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute inset-y-0 right-0 hidden w-[48%] overflow-hidden lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(240,82,61,.3),transparent_28%)]" />
        <div className="absolute bottom-12 right-12 max-w-sm border-l-4 border-ember pl-6 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Painted Dog Conservation</p>
          <p className="mt-4 text-3xl font-black leading-tight">Saving the painted dog is our mission.</p>
        </div>
      </div>
      <div className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-white p-7 shadow-[0_30px_100px_rgba(0,0,0,.35)] sm:p-10 lg:mr-[48%]">
        <Link href="/" className="text-sm text-stone-500 hover:text-ember">
          ← Back to home
        </Link>
        <h1 className="mt-4 text-3xl font-bold">
          {title ?? (isLogin ? "Welcome back" : "Join the pack")}
        </h1>
        <p className="mt-1 text-stone-600">
          {subtitle ?? (isLogin ? "Log in to your account." : "Create an account to get involved.")}
        </p>

        <form action={formAction} className="mt-8 space-y-4">
          {!isLogin && <input name="name" placeholder="Full name" className={field} required />}
          <input name="email" type="email" placeholder="Email" className={field} required />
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
          <Link
            href={isLogin ? "/register" : "/login"}
            className="font-semibold text-savanna hover:underline"
          >
            {isLogin ? "Create an account" : "Log in"}
          </Link>
        </p>
      </div>
    </main>
  );
}
