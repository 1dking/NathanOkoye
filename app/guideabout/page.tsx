import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your LinkedIn headline and About, in ten minutes",
  description:
    "A free fill-in worksheet. Write your LinkedIn headline and About for the person who hires you, then copy them into LinkedIn.",
};

const WORKSHEET_URL = "https://www.arivio.io/p/free-guide";
const VIDEO_ID = "RhcIf5AXdFM";

export default function GuideAboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div>
            <p className="eyebrow hero-eyebrow">Free worksheet</p>
            <h1 className="hero-h1 text-balance">
              Your LinkedIn headline and About, in ten minutes.
            </h1>
            <p className="hero-sub">
              A free fill-in worksheet. Copy it into LinkedIn.
            </p>
            <div className="cta-row">
              <a
                href={WORKSHEET_URL}
                className="btn btn-primary btn-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get the worksheet
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IT IS */}
      <section className="section">
        <div className="container">
          <header className="section-header">
            <p className="eyebrow">What you get</p>
            <h2 className="text-balance">Write it for the person who hires you.</h2>
          </header>
          <div className="prose stack">
            <p>
              Your headline is the line under your name. Your About is what
              people read next. Most of them read like a resume.
            </p>
            <p>
              This worksheet helps you write both for the person who hires you,
              in about ten minutes. You fill in a few boxes, in your
              client&apos;s words. Your headline, your About and your first post
              build themselves. Then you copy them into LinkedIn.
            </p>
            <p>
              Your answers stay on your own device. Nothing is sent anywhere.
              You put in your name and email once, and we send you the download
              link.
            </p>
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section className="section section-paper-deep">
        <div className="container">
          <header className="section-header">
            <p className="eyebrow">Watch first</p>
            <h2 className="text-balance">
              The three things people see first on your LinkedIn.
            </h2>
          </header>
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "900px",
              margin: "0 auto",
              aspectRatio: "16 / 9",
            }}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
              title="How to write the three things people see first on your LinkedIn"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          </div>
          <p style={{ textAlign: "center", marginTop: "1rem" }}>
            <a
              href={`https://youtu.be/${VIDEO_ID}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch it on YouTube
            </a>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container">
          <h2 className="text-balance">Ready to write yours?</h2>
          <p>It takes about ten minutes and it is free.</p>
          <div className="cta-row">
            <a
              href={WORKSHEET_URL}
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get the worksheet
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
