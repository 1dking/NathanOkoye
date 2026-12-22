"use client";

import { useState } from "react";

export type Area = { name: string; score: number; quote: string; why: string };
export type Section = { name: string; rating: "working" | "small_tweak" | "fix_this"; note: string };
export type Result = {
  archetype: string; stranger_assumes: string; score: number; areas: Area[]; sections: Section[];
  rewrites: { headline: string; about_opening: string; experience?: string };
  headline_test?: { passes: boolean; why: string } | string;
  fix_list: { step: string; minutes: number }[]; audience_note: string;
};
export type Meta = { name: string; photo_url?: string; headline: string; about_opening: string; followers?: number };

const TAG: Record<Section["rating"], string> = { working: "Working", small_tweak: "Small tweak", fix_this: "Fix this" };

function Copy({ text, label = "Copy this" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return <button type="button" className="lc-copy" onClick={() => { navigator.clipboard?.writeText(text).then(() => setDone(true)).catch(() => {}); }}>{done ? "Copied" : label}</button>;
}

export default function ReportView({ result: r, meta, selfRating, site }: { result: Result; meta: Meta | null; selfRating?: number; site: string }) {
  const stranger = Math.round(r.score / 10);
  const post = `I just ran my LinkedIn through a free first impression test. A stranger would see me as ${r.archetype}, and it scored me ${r.score} out of 100. Try yours.\n\n${site}/linkedincoach`;
  const ht = typeof r.headline_test === "object" && r.headline_test ? r.headline_test : null;
  return (
    <div className="lc-report">
      <p className="lc-eyebrow">{meta?.name ? `${meta.name}'s first impression report` : "Your first impression report"}</p>
      <h2 style={{ marginTop: ".75rem" }}>{r.stranger_assumes}</h2>
      <div className="lc-scorebox">
        <div><p className="lc-score">{r.score}<span> / 100</span></p><p className="lc-dim" style={{ margin: 0 }}>{r.archetype}</p></div>
        {selfRating ? (
          <div className="lc-vs"><p>You rated yourself <b>{selfRating}/10</b></p><p>A stranger scores you <b>{stranger}/10</b></p></div>
        ) : null}
      </div>

      {ht && <div className="lc-card"><p className="lc-eyebrow">The headline test</p><p style={{ marginTop: ".4rem" }}><b>{ht.passes ? "Passed. " : "Not yet. "}</b>{ht.why}</p></div>}

      <h3>The five things strangers judge</h3>
      {r.areas.map((a) => (
        <div key={a.name} className="lc-card">
          <div className="lc-row"><span>{a.name}</span><span>{a.score} / 5</span></div>
          <div className="lc-bar"><i style={{ width: `${a.score * 20}%` }} /></div>
          {a.quote && <p className="lc-q">{a.quote}</p>}
          <p style={{ marginTop: ".5rem" }}>{a.why}</p>
        </div>
      ))}
      {r.audience_note && <p style={{ marginTop: "2rem" }}>{r.audience_note}</p>}

      <h3>Before and after</h3>
      <div className="lc-card">
        <p className="lc-eyebrow">Headline</p>
        <p className="lc-orig">Now</p><p>{meta?.headline || "Not found"}</p>
        <p className="lc-orig lc-new">Try</p><p>{r.rewrites.headline}</p><Copy text={r.rewrites.headline} />
      </div>
      <div className="lc-card">
        <p className="lc-eyebrow">About, opening lines</p>
        <p className="lc-orig">Now</p><p>{meta?.about_opening || "Not found"}</p>
        <p className="lc-orig lc-new">Try</p><p>{r.rewrites.about_opening}</p><Copy text={r.rewrites.about_opening} />
      </div>
      {r.rewrites.experience ? (
        <div className="lc-card"><p className="lc-eyebrow">Experience</p><p className="lc-orig lc-new">Try</p><p>{r.rewrites.experience}</p><Copy text={r.rewrites.experience} /></div>
      ) : null}

      {r.sections.length > 0 && (<>
        <h3>Section by section</h3>
        {r.sections.map((s) => (
          <div key={s.name} className="lc-card"><p><b>{s.name}</b> <span className={`lc-tag-${s.rating}`} style={{ marginLeft: ".5rem", fontSize: "1rem" }}>{TAG[s.rating]}</span></p><p className="lc-dim" style={{ marginTop: ".3rem" }}>{s.note}</p></div>
        ))}
      </>)}

      <h3>Your 15 minute fix list</h3>
      <ol className="lc-ol">{r.fix_list.map((f, i) => <li key={i}>{f.step} <span style={{ color: "var(--cin-cream-dim)" }}>({f.minutes} min)</span></li>)}</ol>

      <h3>Share your result</h3>
      <div className="lc-share">
        <p className="lc-eyebrow">First impression</p>
        <p className="lc-share-score">{r.score}<span>/100</span></p>
        <p className="lc-share-arch">{r.archetype}</p>
        <p className="lc-dim" style={{ margin: 0 }}>nathanokoye.com/linkedincoach</p>
      </div>
      <p className="lc-dim">Post it with this text.</p>
      <div className="lc-card"><p style={{ whiteSpace: "pre-line" }}>{post}</p><Copy text={post} label="Copy the post" /></div>

      <div className="lc-card" style={{ marginTop: "3rem", padding: "1.6rem" }}>
        <h2 style={{ fontSize: "2rem" }}>Want a real person to look?</h2>
        <p className="lc-dim">Want a second pair of eyes on it? Reply to the email and tell me what you'd like help with.</p>
        <a className="lc-btn" style={{ marginTop: "1.25rem" }} href="/contact">Talk to me</a>
        <a className="lc-btn lc-btn-ghost" style={{ marginTop: "1.25rem" }} href="https://www.arivio.io/p/free-guide">Get the free guide</a>
      </div>
      <button type="button" className="lc-link" onClick={() => window.print()}>Download as PDF</button>
    </div>
  );
}
