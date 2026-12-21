"use client";

import { useEffect, useState } from "react";

const STEPS = ["Headline", "About", "Featured", "Experience", "Proof"];

/* A LinkedIn profile on a phone that scans itself, like a stranger reading it. */
export default function PhoneMock() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % STEPS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="pm">
      <div className="pm-phone" aria-hidden="true">
        <div className="pm-notch" />
        <div className="pm-screen">
          <div className="pm-roll"><img className="pm-shot" src="/images/profile-full.jpg" alt="" width={518} height={1840} /></div>
          <div className="pm-scan" />
        </div>
      </div>
      <p className="pm-cap">Analyzing this profile&hellip;</p>
      <p className="pm-step" key={i}>{STEPS[i]}</p>
    </div>
  );
}
