"use client";

import { useEffect, useState } from "react";
import ReportView, { type Meta, type Result } from "../ReportView";
import "../phonemock.css";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.ocidm.io";

export default function ReportClient() {
  const [data, setData] = useState<{ result: Result; meta: Meta; self_rating: number } | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("id") || "";
    if (!id) { setError("This link is missing its report id."); return; }
    fetch(`${API_URL}/api/first-impression/report?id=${encodeURIComponent(id)}`)
      .then(async (r) => { const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || "We can't find that report."); setData(j); })
      .catch((e) => setError(e.message || "We can't find that report."));
  }, []);
  if (error) return <div><h2>Report not found</h2><p className="lc-dim">{error}</p><a className="lc-btn" href="/linkedincoach">Run the test</a></div>;
  if (!data) return <div className="lc-load"><h2>Opening your report.</h2><div className="lc-pulse"><i /></div></div>;
  return <ReportView result={data.result} meta={data.meta} selfRating={data.self_rating || undefined} site="https://nathanokoye.com" />;
}
