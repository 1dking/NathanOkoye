"use client";

import { useEffect, useRef, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.ocidm.io";

const GROUPS = ["Business owner", "Consultant or coach", "Agency or professional services", "Executive or leader", "Creator or influencer", "Looking for work", "Something else"];
const AUDIENCES = ["Clients or customers", "Employers or recruiters", "Investors or funders", "Partners", "Someone else"];

type Area = { name: string; score: number; quote: string; why: string };
type Section = { name: string; rating: "working" | "small_tweak" | "fix_this"; note: string };
type Result = {
  archetype: string; stranger_assumes: string; score: number; areas: Area[]; sections: Section[];
  rewrites: { headline: string; about_opening: string }; fix_list: { step: string; minutes: number }[]; audience_note: string;
};

const tag: Record<Section["rating"], [string]> = {
  working: ["Working"], small_tweak: ["Small tweak"], fix_this: ["Fix this"],
};

function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="lc-copy" onClick={() => { navigator.clipboard?.writeText(text).then(() => setDone(true)).catch(() => {}); }}>
      {done ? "Copied" : "Copy this"}
    </button>
  );
}

export default function LinkedInCoach() {
  const [step, setStep] = useState(0);
  const [group, setGroup] = useState("");
  const [audience, setAudience] = useState("");
  const [link, setLink] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("reading");
  const [result, setResult] = useState<Result | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [step]);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const url = /^https?:\/\//i.test(link.trim()) ? link.trim() : `https://${link.trim()}`;
    try {
      const res = await fetch(`${API_URL}/api/first-impression/start`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, url, group, audience, website: trap }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) { setError(j.error || "Something went wrong. Please try again."); return; }
      setStep(4); setPhase("reading");
      const id = j.id; let tries = 0;
      timer.current = setInterval(async () => {
        tries += 1;
        try {
          const s = await (await fetch(`${API_URL}/api/first-impression/status?id=${id}`)).json();
          if (s.status === "reading" || s.status === "analysing") setPhase(s.status);
          if (s.status === "done") { clearInterval(timer.current!); setResult(s.result); setStep(5); }
          if (s.status === "error" || s.status === "unknown" || tries > 80) {
            clearInterval(timer.current!);
            setError(s.code === "provider_off" || s.code === "provider_not_wired"
              ? "The audit is being switched on and isn't ready yet. Your email is saved, and we'll send your report the moment it is."
              : "We couldn't read that profile. Check that it's public and try again.");
            setStep(3);
          }
        } catch { /* keep trying */ }
      }, 3000);
    } catch { setError("We couldn't reach the server. Please try again."); }
  }

  if (step === 0) {
    return (
      <div>
        <p className="lc-eyebrow">Free LinkedIn check</p>
        <h1 style={{ marginTop: "1rem" }}>Someone just opened your LinkedIn. <em>What did they see?</em></h1>
        <p className="lc-lead">We read your public profile the way a stranger does, tell you what they walk away thinking, and rewrite the parts that cost you. About two minutes.</p>
        <button type="button" className="lc-btn" onClick={() => setStep(1)}>Show me what they see</button>
        <p className="lc-dim">Free. For any person or company on LinkedIn.</p>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div>
        <h2>What best describes you?</h2>
        <div className="lc-grid">{GROUPS.map((g) => <button key={g} type="button" className="lc-choice" onClick={() => { setGroup(g); setStep(2); }}>{g}</button>)}</div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div>
        <h2>Who do you most want to impress?</h2>
        <div className="lc-grid">{AUDIENCES.map((a) => <button key={a} type="button" className="lc-choice" onClick={() => { setAudience(a); setStep(3); }}>{a}</button>)}</div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div>
        <h2>Drop your LinkedIn link.</h2>
        <p className="lc-dim">Copy the address from the top of your browser when you&apos;re on your profile. Your profile needs to be public.</p>
        <form onSubmit={start}>
          <input className="lc-input" placeholder="linkedin.com/in/your-name" value={link} onChange={(e) => setLink(e.target.value)} required />
          <input className="lc-input" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="lc-input" type="email" placeholder="Your email, so we can send a copy" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="lc-hp" tabIndex={-1} autoComplete="off" aria-hidden name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
          {error && <p className="lc-err">{error}</p>}
          <button type="submit" className="lc-btn">Read my profile</button>
          <p className="lc-dim">We only read your public profile. Your email gets you a copy of the report and our occasional LinkedIn tips. Unsubscribe any time.</p>
        </form>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="lc-load">
        <h2>{phase === "analysing" ? "Reading it like a stranger would." : "Opening your profile."}</h2>
        <p className="lc-dim">This takes about two minutes. Keep this tab open.</p>
        <div className="lc-pulse"><i /></div>
      </div>
    );
  }
  const r = result!;
  return (
    <div>
      <p className="lc-eyebrow">{r.archetype}</p>
      <h2 style={{ marginTop: ".75rem" }}>{r.stranger_assumes}</h2>
      <p className="lc-score">{r.score}<span> / 100</span></p>
      <div style={{ marginTop: "1.5rem" }}>
        {r.areas.map((a) => (
          <div key={a.name} className="lc-card">
            <div className="lc-row"><span>{a.name}</span><span>{a.score} / 5</span></div>
            <div className="lc-bar"><i style={{ width: `${a.score * 20}%` }} /></div>
            {a.quote && <p className="lc-q">{a.quote}</p>}
            <p style={{ marginTop: ".5rem" }}>{a.why}</p>
          </div>
        ))}
      </div>
      {r.audience_note && <p style={{ marginTop: "2rem" }}>{r.audience_note}</p>}
      <h3>Rewrites you can use</h3>
      <div className="lc-card"><p className="lc-eyebrow">Headline</p><p style={{ marginTop: ".5rem" }}>{r.rewrites.headline}</p><Copy text={r.rewrites.headline} /></div>
      <div className="lc-card"><p className="lc-eyebrow">About, opening lines</p><p style={{ marginTop: ".5rem" }}>{r.rewrites.about_opening}</p><Copy text={r.rewrites.about_opening} /></div>
      {r.sections.length > 0 && (<>
        <h3>Section by section</h3>
        {r.sections.map((s) => (
          <div key={s.name} className="lc-card"><p><b>{s.name}</b> <span className={`lc-tag-${s.rating}`} style={{ marginLeft: ".5rem", fontSize: "1rem" }}>{tag[s.rating]?.[0]}</span></p><p className="lc-dim" style={{ marginTop: ".3rem" }}>{s.note}</p></div>
        ))}
      </>)}
      <h3>Your 15 minute fix list</h3>
      <ol className="lc-ol">{r.fix_list.map((f, i) => <li key={i}>{f.step} <span style={{ color: "var(--cin-cream-dim)" }}>({f.minutes} min)</span></li>)}</ol>
      <div className="lc-card" style={{ marginTop: "3rem", padding: "1.6rem" }}>
        <h2 style={{ fontSize: "2rem" }}>Want a real person to look?</h2>
        <p className="lc-dim">We read your profile ourselves and send you a short video of what we see.</p>
        <a className="lc-btn" style={{ marginTop: "1.25rem" }} href="/contact">Talk to us</a>
        <a className="lc-btn lc-btn-ghost" style={{ marginTop: "1.25rem" }} href="https://www.arivio.io/p/free-guide">Get the free guide</a>
      </div>
      <button type="button" className="lc-link" onClick={() => { setResult(null); setLink(""); setStep(0); }}>Check another profile</button>
    </div>
  );
}
