import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Nathan Okoye",
  description:
    "I teach business owners how to make social media and ads work. If you'd rather have it done for you, that's what we do at OCIDM.",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <p className="eyebrow hero-eyebrow">About</p>
              <h1 className="hero-h1 text-balance">About Nathan Okoye</h1>
              <p className="hero-sub">
                I teach business owners how to make social media and ads work. Fifteen years of practice.
              </p>
            </div>
            <div className="portrait-frame">
              <Image src="/images/nateceo.png" alt="Portrait of Nathan Okoye" loading="eager" priority width={1080} height={1350} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 THE ORIGIN */}
      <section className="section">
        <div className="container">
          <header className="section-header">
            <p className="eyebrow">The Origin</p>
            <h2 className="text-balance">I didn&apos;t climb the ladder. I climbed the tree.</h2>
          </header>
          <div className="prose stack">
            <p>I started out doing everything. Websites. Videos. Graphics. Music videos. Social media. If someone needed it and I could figure it out, I did it. I called it a business. What it actually was, was a one-man operation with no niche, no offer, and no idea what I was really selling.</p>
            <p>When someone asked me what I did, I told them everything. And I watched their eyes glaze over.</p>
            <p>I didn&apos;t go to school for business. I didn&apos;t come up through an agency. I learned by doing, by failing, by staying up through the night. For a long time that felt like a weakness. I had imposter syndrome.</p>
            <p>What I didn&apos;t see then was that my path took me deep into territory most people skip. I learned what happens when you post every day and you&apos;re not speaking in the language of the person you want to do business with. I learned what happens when you take clients who can&apos;t afford you because you&apos;re working from scarcity.</p>
          </div>
        </div>
      </section>

      {/* SECTION 2 THE SHIFT */}
      <section className="section section-paper-deep">
        <div className="container">
          <header className="section-header">
            <p className="eyebrow">The Shift</p>
            <h2 className="text-balance">The moment everything changed.</h2>
          </header>
          <div className="prose stack">
            <p>A client told us she would pay later. She never did. That&apos;s when I understood I had been aiming at the wrong market with the talent I had.</p>
            <p>Another client pushed back on our price. When we finished, she told us she would have paid far more. We didn&apos;t know what we were worth because we hadn&apos;t learned to say it in a way people understand.</p>
            <p>So we stopped taking clients who didn&apos;t fit. We got more focused, less stressed, and the results finally matched what we were capable of.</p>
            <p>I learned all of it the hard way. That&apos;s exactly why the work holds up now.</p>
          </div>
        </div>
      </section>

      {/* IMAGE BREAK — the diagnostic in progress */}
      <section className="image-band">
        <div className="container">
          <figure className="img-frame img-frame--banner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/about-notebook.png" alt="A discovery-session workbook open on a wooden desk, notes reading &lsquo;Creative Authenticity&rsquo; and &lsquo;the gap is costing you more than you know&rsquo;. The craft behind the work." />
          </figure>
        </div>
      </section>

      {/* SECTION 3 WHO NATHAN IS */}
      <section className="section">
        <div className="container">
          <header className="section-header">
            <p className="eyebrow">Who Nathan Is</p>
            <h2 className="text-balance">What fifteen years actually looks like.</h2>
          </header>
          <div className="prose stack">
            <p>I teach business owners how to make social media and ads work. I also run OCIDM, where my team does it for clients who would rather have it done for them. The thinking I publish on this site is the same thinking underneath every client engagement.</p>
            <p>Social media is your reputation department. People look you up before they ever call you. So I start with your client, what they are interested in and how they put it, and build everything from there.</p>
            <p>The practice has run across philanthropy, education, arts, and civic sectors. A philanthropic advisor whose clients raised $135M+ after repositioning. A festival that sold out for the first time in fifteen years. A festival that drew 15,000 people. A product launch that brought in $39,378.53 in about five months.</p>
            <p>None of those results came from tactics. They came from starting in the right place, with the right question, every time.</p>
            <p>Outside the work, I am a father. The fear of not being able to provide for my kids was one of the early engines that kept me pushing through the years when nothing was working. That same clarity about what actually matters is what keeps the work honest now.</p>
          </div>

          <div className="image-duo mt-7">
            <figure className="img-frame img-frame--landscape">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/about.png"
                alt="Nathan Okoye in a navy suit, seated in a teal wingback chair against a teal backdrop. A composed portrait."
                style={{ objectPosition: "center 24%" }}
              />
            </figure>
            <figure className="img-frame img-frame--landscape">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/about-conversation.png" alt="Nathan in conversation with a client across a boardroom table, notebooks and reference materials in frame. The work in progress." />
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 4 WHAT I RUN */}
      <section className="cta-banner">
        <div className="container">
          <p className="eyebrow eyebrow-plain" style={{ display: 'block', textAlign: 'center', marginBottom: '1.25rem' }}>What I run</p>
          <h2 className="text-balance">Done for you, at OCIDM.</h2>
          <p>If you&apos;d rather have it done for you, that&apos;s what we do at OCIDM.</p>
          <p>The full practice lives at ocidm.io. This site is where I teach.</p>
          <div className="cta-row">
            <a href="#" data-arivio-widget="open" className="btn btn-primary btn-lg">Work with me</a>
          </div>
        </div>
      </section>
    </>
  );
}
