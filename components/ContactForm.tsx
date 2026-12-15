"use client";

import { useActionState } from "react";
import { sendMessage } from "@/app/actions/contact";

const field =
  "w-full rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-white placeholder:text-white/50 outline-none transition focus:border-ember focus:bg-white/15 focus:ring-4 focus:ring-ember/15";

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, undefined);

  return (
    <section id="contact" className="bg-bush py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.72fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ember">Get in touch</p>
          <h2 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">Contact Us</h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-white/65">Painted Dog Conservation, PO BOX 72, Dete, Zimbabwe.</p>
        </div>
        <form action={action} className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="name" placeholder="Your name" className={field} required />
            <input name="email" type="email" placeholder="Your email" className={field} required />
            <textarea name="message" rows={5} placeholder="Your message" className={`${field} sm:col-span-2`} required />
            {state?.error && <p className="text-sm text-red-400 sm:col-span-2">{state.error}</p>}
            {state?.success && <p className="text-sm text-green-400 sm:col-span-2">{state.success}</p>}
            <button
              disabled={pending}
              className="mt-2 w-full max-w-xs justify-self-start rounded-full bg-ember px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-savanna disabled:opacity-60 sm:col-span-2"
            >
              {pending ? "Sending..." : "Send message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
