"use client";

import { useEffect, useRef, useState } from "react";
import PhoneMock from "./PhoneMock";
import ReportView, { type Result, type Meta } from "./ReportView";
import "./phonemock.css";

const CONSENT_TEXT = "Yes, add me to Nate's list for the LinkedIn tips. One click to leave.";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.ocidm.io";

const GROUPS = ["Business owner", "Consultant or coach", "Agency or professional services", "Executive or leader", "Creator or influencer", "Looking for work", "Something else"];
const AUDIENCES = ["Clients or customers", "Employers or recruiters", "Investors or funders", "Partners", "Someone else"];

export default function LinkedInCoach() {
  const [step, setStep] = useState(0);
  const [group, setGroup] = useState("");
  const [audience, setAudience] = useState("");
  const [link, setLink] = useState("");
  const [email, setEmail] = useState("");
  const [subscribe, setSubscribe] = useState(false);
  const [name, setName] = useState("");
  const [trap, setTrap] = useState("");
  const [rating, setRating] = useState(6);
  const [tick, setTick] = useState(0);
  const [meta, setMeta] = useState<Meta | null>(null);
  const [rid, setRid] = useState("");
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("reading");
  const [result, setResult] = useState<Result | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [step]);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  useEffect(() => { if (step !== 4) return; const t = setInterval(() => setTick((n) => n + 1), 2600); return () => clearInterval(t); }, [step]);

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const url = /^https?:\/\//i.test(link.trim()) ? link.trim() : `https://${link.trim()}`;
    try {
      const res = await fetch(`${API_URL}/api/first-impression/start`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, url, group, audience, website: trap, self_rating: rating, subscribe, consent_text: CONSENT_TEXT }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) { setError(j.error || "Something went wrong. Please try again."); return; }
      setStep(4); setPhase("reading");
      const id = j.id; setRid(id); setTick(0); let tries = 0;
      timer.current = setInterval(async () => {
        tries += 1;
        try {
          const s = await (await fetch(`${API_URL}/api/first-impression/status?id=${id}`)).json();
          if (s.status === "reading" || s.status === "analysing") setPhase(s.status);
          if (s.status === "done") { clearInterval(timer.current!); setResult(s.result); setMeta(s.meta || null); setStep(5); }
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
      <div className="lc-hero">
        <div className="lc-hero-copy">
          <p className="lc-eyebrow">Free LinkedIn first impression test</p>
          <h1 style={{ marginTop: "1rem" }}>What did <br />they <em className="lc-serif">see?</em></h1>
          <p className="lc-lead">Someone just opened your LinkedIn. We read your public profile the way a stranger does, tell you what they walk away thinking, and rewrite the parts that cost you. About two minutes.</p>
          <button type="button" className="lc-btn" onClick={() => setStep(1)}>Start my free check</button>
          <p className="lc-dim">Free. For any person or company on LinkedIn.</p>
        </div>
        <PhoneMock />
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
        <div className="lc-grid">{AUDIENCES.map((a) => <button key={a} type="button" className="lc-choice" onClick={() => { setAudience(a); setStep(6); }}>{a}</button>)}</div>
      </div>
    );
  }
  if (step === 6) {
    return (
      <div>
        <h2>How clear is your LinkedIn today?</h2>
        <p className="lc-dim">Be honest. We&apos;ll show you how a stranger scores it next to your own rating.</p>
        <p className="lc-score" style={{ marginTop: "1.5rem" }}>{rating}<span> / 10</span></p>
        <input type="range" min={1} max={10} value={rating} onChange={(e) => setRating(Number(e.target.value))} className="lc-range" aria-label="How clear is your LinkedIn" />
        <div className="lc-row" style={{ fontWeight: 400, color: "var(--cin-cream-dim)", marginTop: ".4rem" }}><span>Confusing</span><span>Crystal clear</span></div>
        <button type="button" className="lc-btn" onClick={() => setStep(3)}>Next</button>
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
          <label className="lc-check"><input type="checkbox" checked={subscribe} onChange={(e) => setSubscribe(e.target.checked)} /> <span>{CONSENT_TEXT}</span></label>
          <input className="lc-hp" tabIndex={-1} autoComplete="off" aria-hidden name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
          {error && <p className="lc-err">{error}</p>}
          <button type="submit" className="lc-btn">Read my profile</button>
          <p className="lc-dim">We only read your public profile. Your report comes either way.</p>
        </form>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="lc-load">
        <h2>{phase === "analysing" ? "Reading it like a stranger would." : "Opening your profile."}</h2>
        <p className="lc-step-msg" key={tick}>{["Reading your headline", "Reading your About", "Checking what you feature", "Looking at your experience", "Weighing your proof", "Writing your rewrites"][tick % 6]}&hellip;</p>
        <p className="lc-dim">This takes about two minutes. Keep this tab open.</p>
        <div className="lc-pulse"><i /></div>
      </div>
    );
  }
  return (
    <div>
      <ReportView result={result!} meta={meta} selfRating={rating} site="https://nathanokoye.com" />
      {rid && <p className="lc-dim" style={{ marginTop: "2rem" }}>We also emailed you a link to this report. <a href={`/linkedincoach/report?id=${rid}`} style={{ color: "var(--cin-emerald-bright)" }}>Open it on its own page</a>.</p>}
      <button type="button" className="lc-link" onClick={() => { setResult(null); setLink(""); setStep(0); }}>Check another profile</button>
    </div>
  );
}
