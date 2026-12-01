"use client";
import { useState } from "react";
import { EMAIL } from "../data";

export default function ContactForm() {
  const [state, setState] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const r = await fetch("/api/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setState(r.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }
  if (state === "sent") return <p role="status" className="self-start rounded-xl border border-line bg-white p-6 font-semibold text-ink">Thank you. Your message has been sent.</p>;
  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl border border-line bg-white p-6">
      <div><label htmlFor="email" className="label">Your email</label><input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className="field" /></div>
      <div><label htmlFor="subject" className="label">Subject</label><input id="subject" name="subject" required maxLength={150} className="field" /></div>
      <div><label htmlFor="message" className="label">Message</label><textarea id="message" name="message" required maxLength={5000} rows={5} className="field" /></div>
      <button disabled={state === "sending"} className="btn w-full disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
      {state === "error" && <p role="alert" className="text-sm text-red-700">Your message could not be sent. Please email <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}
    </form>
  );
}
