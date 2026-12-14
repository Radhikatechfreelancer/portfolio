import Image from "next/image";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ContactForm from "./components/ContactForm";
import { EMAIL, LINKEDIN, RESUME, CREDLY, STATS, CAPABILITIES, FEATURED, AWS, AWS_ALSO, EXPERIENCE, SKILLS, CERTS, EDUCATION, AWARDS } from "./data";

const FLOW = [
  ["Enquiry arrives", "Website, Meta lead ad or Marketplace"],
  ["AI agent responds", "Answers and asks qualifying questions"],
  ["Person stays in control", "Can pause the AI or take over"],
  ["Showing booked", "Agent is notified"],
];

export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <section className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div>
            <p className="font-semibold text-accent">Full-stack and AI engineer, Toronto</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">I build AI agents and automation for real businesses.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">I&apos;m Radha Gupta. I take AI products from requirements to launch: LLM workflows, full-stack apps, Chrome extensions and AWS deployment.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn">See my work</a>
              <a href={RESUME} target="_blank" rel="noopener" className="btn-ghost">Download résumé</a>
            </div>
          </div>
          <figure className="rounded-2xl border border-line bg-tint p-6 sm:p-8">
            <figcaption className="mb-5 text-sm font-semibold text-ink">How ListToLead, my AI lead assistant, works</figcaption>
            <ol>
              {FLOW.map(([t, d], i) => (
                <li key={t} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < FLOW.length - 1 && <span aria-hidden="true" className="absolute left-4 top-8 h-full w-px bg-accent/30" />}
                  <span className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${i === 1 ? "bg-accent text-white" : "border border-accent bg-white text-accent"}`}>{i + 1}</span>
                  <div><p className="font-bold text-ink">{t}</p><p className="text-sm">{d}</p></div>
                </li>
              ))}
            </ol>
          </figure>
        </section>

        <section aria-label="Highlights" className="border-y border-line">
          <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
            {STATS.map(([n, l, href]) => (
              <div key={n} className="flex flex-col-reverse justify-end"><dt className="mt-1 text-sm">{l}</dt><dd className="text-xl font-extrabold text-ink sm:text-2xl">{href ? <a href={href} target="_blank" rel="noopener" className="hover:text-accent">{n}<span className="sr-only"> (verify on Credly)</span></a> : n}</dd></div>
            ))}
          </dl>
        </section>

        <section id="work" className="wrap section">
          <h2 className="h2">Featured work</h2>
          <div className="mt-10 space-y-16">
            {FEATURED.map((p, i) => (
              <article key={p.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                <a href={p.url} target="_blank" rel="noopener" aria-label={`Open ${p.title}`} className={`relative block aspect-[16/10] overflow-hidden rounded-xl border border-line shadow-sm ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={p.image} alt={`${p.title} home page`} fill priority={i === 0} sizes="(max-width:1024px) 100vw, 560px" className="object-cover object-top" />
                </a>
                <div>
                  <p className="text-sm font-semibold text-accent">{p.kind}</p>
                  <h3 className="mt-1 break-words text-2xl font-bold text-ink">{p.title}</h3>
                  <p className="mt-3 leading-relaxed">{p.text}</p>
                  <p className="mt-4 rounded-lg bg-tint p-4 font-medium text-ink">{p.result}</p>
                  {p.points && <dl className="mt-4 grid gap-3 sm:grid-cols-2">{p.points.map(([k, v]) => <div key={k}><dt className="text-sm font-bold text-ink">{k}</dt><dd className="text-sm">{v}</dd></div>)}</dl>}
                  <ul className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
                  <a href={p.url} target="_blank" rel="noopener" className="link mt-5 inline-block">Visit live site<span className="sr-only">: {p.title}</span></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="ai" className="bg-tint"><div className="wrap section">
          <h2 className="h2">What I do with AI</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(([t, d]) => <div key={t} className="border-t-2 border-accent pt-4"><dt className="font-bold text-ink">{t}</dt><dd className="mt-2 text-sm leading-relaxed">{d}</dd></div>)}
          </dl>
        </div></section>

        <section id="aws" className="wrap section grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="h2">AWS in production</h2>
            <p className="mt-4 leading-relaxed">My current products run on AWS, with infrastructure defined in code.</p>
            <p className="mt-4 text-sm leading-relaxed">Also experienced with {AWS_ALSO}. AWS Essential Certification.</p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {AWS.map(([t, d]) => <div key={t} className="bg-white p-5"><dt className="font-bold text-ink">{t}</dt><dd className="text-sm">{d}</dd></div>)}
          </dl>
        </section>

        <section className="border-t border-line"><div className="wrap section"><h2 className="h2">More projects</h2><Projects /></div></section>

        <section id="experience" className="bg-tint"><div className="wrap section">
          <h2 className="h2">Experience</h2>
          <ol className="mt-10 space-y-8">
            {EXPERIENCE.map(([role, org, when, pts]) => (
              <li key={org} className="grid gap-2 border-t border-line pt-6 md:grid-cols-[200px_1fr]">
                <p className="text-sm font-medium text-muted">{when}</p>
                <div><h3 className="font-bold text-ink">{role}</h3><p className="text-sm font-medium text-accent">{org}</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">{pts.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </li>
            ))}
          </ol>
        </div></section>

        <section className="wrap section">
          <h2 className="h2">Skills and credentials</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">{SKILLS.map(([t, d]) => <div key={t}><dt className="font-bold text-ink">{t}</dt><dd className="mt-1 text-sm leading-relaxed">{d}</dd></div>)}</dl>
          <div className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
            {[["Certifications", CERTS], ["Education", EDUCATION], ["Awards", AWARDS]].map(([t, xs]) => <div key={t}>
              <h3 className="font-bold text-ink">{t}</h3>
              {t === "Certifications" && <a href={CREDLY} target="_blank" rel="noopener" className="link mt-1 inline-block text-sm">Verify on Credly ↗</a>}
              {/* an item is plain text, or [text, link] for one with its own badge page */}
              <ul className="mt-3 space-y-2 text-sm">{xs.map((x) => typeof x === "string" ? <li key={x}>{x}</li> : <li key={x[0]}><a href={x[1]} target="_blank" rel="noopener" className="link font-medium">{x[0]}</a></li>)}</ul>
            </div>)}
          </div>
        </section>

        <section id="contact" className="bg-tint"><div className="wrap section grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h2">Let&apos;s work together</h2>
            <p className="mt-4 max-w-md leading-relaxed">I&apos;m open to new opportunities in AI engineering and automation. Send a message and I&apos;ll get back to you.</p>
            <ul className="mt-6 space-y-2">
              <li><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a className="link" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a></li>
            </ul>
          </div>
          <ContactForm />
        </div></section>
      </main>
      <footer className="border-t border-line"><p className="wrap py-8 text-sm text-muted">Radha Gupta. All rights reserved.</p></footer>
    </div>
  );
}
