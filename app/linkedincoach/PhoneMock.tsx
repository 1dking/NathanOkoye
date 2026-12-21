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
          <div className="pm-banner"><span className="pm-bt">Get more out<br />of LinkedIn.</span><span className="pm-bs">Real conversations, not just likes.</span></div>
          <img className="pm-avatar" src="/images/nate-avatar.jpg" alt="" width={72} height={72} />
          <div className="pm-body">
            <p className="pm-name">Nathan Okoye</p>
            <p className="pm-head">I teach business owners how to get more out of LinkedIn. Done for you at OCIDM.</p>
            <p className="pm-meta">Hamilton, Ontario, Canada · 925 followers</p>
            <div className="pm-btns"><span className="pm-b1">Follow</span><span className="pm-b2">Message</span></div>
            <p className="pm-h">About</p>
            <p className="pm-text">A lot of people come on LinkedIn and post like it&apos;s Facebook, Instagram or Pinterest. It isn&apos;t the same thing. Once you&apos;re linked, you&apos;re in. You&apos;re in for a conversation.</p>
            <p className="pm-h">Featured</p>
            <div className="pm-feat"><span /><span /></div>
          </div>
          <div className="pm-scan" />
        </div>
      </div>
      <p className="pm-cap">Analyzing this profile&hellip;</p>
      <p className="pm-step" key={i}>{STEPS[i]}</p>
    </div>
  );
}
