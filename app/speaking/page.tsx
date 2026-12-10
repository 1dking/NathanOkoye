import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "Nathan Okoye speaks on making social media and ads work, and why posting every day gets you nowhere. Available for conferences, association meetings, and business gatherings.",
};

export default function SpeakingPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow hero-eyebrow">Speaking</p>
          <h1 className="hero-h1 text-balance">Speaking</h1>
          <p className="hero-sub">
            Available for talks on making social media and ads work, in your client&apos;s words.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose stack" style={{ maxWidth: "46rem" }}>
            <p>
              I speak on the same topics I write about, at conferences, association meetings, and
              business gatherings where the audience is owners and leaders who want social media to work.
            </p>
          </div>

          <header className="section-header" style={{ marginTop: "3rem" }}>
            <p className="eyebrow">The talk</p>
          </header>
          <div className="prose stack" style={{ maxWidth: "46rem" }}>
            <h2 className="text-balance">Say it back in their words</h2>
            <p>
              A talk or a workshop, shaped to your group. For business owners and leaders who post
              every day and see nothing happen.
            </p>

            <h3>The problem</h3>
            <p>
              They told you to just post and it will come. That worked back in the day. It doesn&apos;t
              now. Social media grew up. It shows people what they&apos;re interested in. If you
              don&apos;t know what your client is interested in, you never show up in their feed.
            </p>

            <h3>What your people walk away with</h3>
            <ul>
              <li>Why posting more doesn&apos;t fix it.</li>
              <li>
                How to find out what your client is interested in, what they can&apos;t stand, and how
                they put it.
              </li>
              <li>How to say it back to them in their words, so they stop scrolling.</li>
              <li>One step they can use on their own social media the next day.</li>
            </ul>

            <h3>The idea underneath</h3>
            <p>
              Social media is your reputation department. People look you up before they ever call
              you. This talk shows how to make yours work like one.
            </p>

            <p>I know festivals, arts, philanthropy, education, civic organizations and consultants best.</p>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <p className="eyebrow eyebrow-plain" style={{ display: "block", textAlign: "center", marginBottom: "1.25rem" }}>
            Availability
          </p>
          <h2 className="text-balance">I take a small number of speaking engagements each year.</h2>
          <p>If you&apos;re organizing something that fits, get in touch.</p>
          <div className="cta-row">
            <a href="#" data-arivio-widget="open" className="btn btn-primary btn-lg">
              Get in touch
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
