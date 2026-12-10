import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work with me",
  description:
    "Posting every day and nothing's happening? Let's talk. The call is 30 minutes and it costs nothing. If you'd rather have it done for you, that's what we do at OCIDM.",
};

export default function ContactPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow hero-eyebrow">Contact</p>
          <h1 className="hero-h1 text-balance">Work with me</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose stack" style={{ maxWidth: "46rem" }}>
            <p>Posting every day and nothing&apos;s happening? Let&apos;s talk.</p>
            <p>
              The call is 30 minutes and it costs nothing. If you&apos;d rather have it done for you,
              that&apos;s what we do at OCIDM.
            </p>
            <div className="cta-row" style={{ marginTop: "1.5rem" }}>
              <a href="#" data-arivio-widget="open" className="btn btn-primary btn-lg">
                Book a free 30 minute call
              </a>
            </div>
            <p style={{ marginTop: "2rem" }}>
              For speaking inquiries, media, or anything else, email{" "}
              <a href="mailto:nathan@ocidm.com">nathan@ocidm.com</a> directly.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
