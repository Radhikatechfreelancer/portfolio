"use client";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { NAV, RESUME } from "../data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="text-lg font-extrabold tracking-tight text-ink">Radha Gupta</a>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map(([t, h]) => (
            <li key={h}><a href={h} className="text-sm font-medium hover:text-accent">{t}</a></li>
          ))}
          <li><a href={RESUME} target="_blank" rel="noopener" className="btn-ghost !px-4 !py-2">Résumé</a></li>
        </ul>
        <button type="button" className="p-2 text-ink md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <ul className="wrap border-t border-line py-3 md:hidden">
          {[...NAV, ["Résumé", RESUME]].map(([t, h]) => (
            <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-2.5 font-medium text-ink">{t}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
