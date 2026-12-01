"use client";
import { useState } from "react";
import Image from "next/image";
import { PROJECTS } from "../data";

const TAGS = ["All", ...new Set(PROJECTS.map((p) => p.tag))];

export default function Projects() {
  const [tag, setTag] = useState("All");
  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2">
        {TAGS.map((t) => (
          <button key={t} type="button" aria-pressed={t === tag} onClick={() => setTag(t)} className={`rounded-full border px-4 py-1.5 text-sm font-medium ${t === tag ? "border-accent bg-accent text-white" : "border-line bg-white hover:border-accent"}`}>{t}</button>
        ))}
      </div>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.filter((p) => tag === "All" || p.tag === tag).map((p) => (
          <li key={p.title} className="flex flex-col overflow-hidden rounded-xl border border-line bg-white">
            {p.image ? (
              <div className="relative h-40 border-b border-line bg-tint"><Image src={p.image} alt="" fill sizes="(max-width:640px) 100vw, 400px" className="object-cover object-top" /></div>
            ) : (
              <div aria-hidden="true" className="flex h-40 items-center justify-center border-b border-line bg-tint px-6 text-center text-xl font-bold text-accent">{p.title}</div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-bold text-ink">{p.title}</h3>
              <p className="text-sm text-muted">{p.org}</p>
              <p className="mt-3 text-sm leading-relaxed">{p.text}</p>
              <p className="mt-3 text-xs text-muted">{p.stack.join(", ")}</p>
              {p.url && <a href={p.url} target="_blank" rel="noopener" className="link mt-auto pt-4 text-sm">View project<span className="sr-only">: {p.title}</span></a>}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
