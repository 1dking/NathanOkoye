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
            <p className="eyebrow">Topics I present</p>
          </header>
          <div className="prose stack" style={{ maxWidth: "46rem" }}>
            <p>
              <strong>Social media is your reputation department.</strong> People look you up before
              they ever call you. How to make yours work like one.
            </p>
            <p>
              <strong>Posting every day and nothing&apos;s happening.</strong> You&apos;re posting for
              yourself and your field, not in the language of the person you want to do business
              with. How to fix that.
            </p>
            <p>
              <strong>Say it back in their words.</strong> Find out what your client is interested in,
              what they can&apos;t stand and how they put it. Then say it back to them.
            </p>
            <p>
              I know festivals, arts, philanthropy, education and civic organizations best.
            </p>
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
