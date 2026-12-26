import type { Metadata } from "next";
import Image from "next/image";
import "./free-review.css";

const BOOK_URL = "https://www.arivio.io/book/nate";

export const metadata: Metadata = {
  title: "Free 30-minute review call",
  description:
    "Bring me one post, profile or page. Leave with one fix. A free 30-minute call, by phone or video, with Nathan Okoye. No pitch. Nothing to upload.",
  alternates: { canonical: "https://nathanokoye.com/free-review" },
};

const EXAMPLES = [
  {
    key: "nonprofit",
    who: "Nonprofit groups",
    before: <>Volunteer shift Saturday, 10 am</>,
    after: (
      <>
        Volunteer shift Saturday, 10 am,
        <br />
        <span className="fr-hl fr-hl--link">Sign up in two minutes</span>
      </>
    ),
  },
  {
    key: "consultants",
    who: "Consultants",
    before: <>HR consultant for growing teams.</>,
    after: (
      <>
        I help small business owners hire <span className="fr-hl">their first employee.</span>
      </>
    ),
  },
  {
    key: "solo",
    who: "Solopreneurs",
    before: <span className="fr-pill">Message</span>,
    after: (
      <span className="fr-after-row">
        <span className="fr-pill">Message</span>
        <span>
          For a quote, <span className="fr-hl">send me a photo and your postal code.</span>
        </span>
      </span>
    ),
  },
];

const STEPS = [
  {
    n: "01",
    h: "Pick a time",
    p: "My Arivio calendar says “Book a time.” Pick a slot under Nathan Okoye for your free 30-minute review.",
  },
  {
    n: "02",
    h: "Show me where people get stuck",
    p: "Tell me what people keep asking you. I’ll open your link and show you where I’d look for the answer.",
  },
  {
    n: "03",
    h: "Leave with one fix",
    p: "I’ll show you exactly what I’d change and where. I’ll email you the new wording so you don’t have to take notes.",
  },
];

const FAQ = [
  ["Is it really free?", "Yes. The full 30 minutes are free. There’s no pitch on the call."],
  [
    "What do I need?",
    "Just a link to one post, profile or page. There’s nothing to upload. Meet me on Google Meet or choose phone and I’ll call you. Phone or video, you choose when you book.",
  ],
  [
    "Can I bring a question people keep asking?",
    "Yes. If students ask whether a shift counts toward their hours, I’ll check the answer with you first. If it does, I might write “High school students can earn volunteer hours on this shift.”",
  ],
  [
    "Can I move the time?",
    "Yes. Reply to the confirmation email and I’ll move it. I take 30-minute calls Mondays to Thursdays, including evenings.",
  ],
  ["Who sees my link? Will I get sales emails?", "Only I see your link. No sales emails unless you ask."],
  ["What happens after the call?", "After the call I email you the finished wording. That is all."],
];

function BookButton({ className = "" }: { className?: string }) {
  return (
    <a className={`fr-btn ${className}`} href={BOOK_URL}>
      Book my free 30-minute review with Nate <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function FreeReviewPage() {
  return (
    <div className="fr">
      <section className="fr-hero">
        <div className="fr-hero-text">
          <p className="fr-eyebrow">Free 30-minute review call</p>
          <h1>
            <span className="fr-l">Bring me one post,</span> <span className="fr-l">profile or <em>page.</em></span>{" "}
            <span className="fr-l">Leave with one fix.</span>
          </h1>
          <p className="fr-lead">You and I will look at your link together on video or by phone.</p>
          <div className="fr-cta-row">
            <BookButton />
            <span className="fr-step">Step 1 of 2</span>
          </div>
          <p className="fr-strong">Prefer a quiet phone call? Pick a phone time on the next page.</p>
          <p className="fr-dim">
            You will land on my calendar. Pick a time, you get a Google Meet link and a confirmation email.
          </p>
          <p className="fr-hours">Mondays to Thursdays, 9 to 5 and 5 to 9 in the evening, Toronto time.</p>
        </div>
        <figure className="fr-hero-art">
          <Image
            src="/images/free-review-nate.png"
            alt="Illustration of Nathan Okoye holding a browser card that reads Volunteer shift Saturday 10 am, Sign up in two minutes"
            width={1040}
            height={885}
            priority
          />
          <figcaption>
            <strong>Nathan Okoye</strong>
            <span>I teach business owners and nonprofit teams how to get more out of LinkedIn</span>
          </figcaption>
        </figure>
      </section>

      <div className="fr-strip">
        <p>
          I email you <strong>the finished wording</strong> after the call, so you can paste it in.
        </p>
        <span>No pitch. Nothing to upload.</span>
      </div>

      <section className="fr-sec">
        <p className="fr-eyebrow">Sample edits</p>
        <h2>Who it&rsquo;s for</h2>
        <div className="fr-cards">
          {EXAMPLES.map((e) => (
            <article className="fr-card" key={e.key}>
              <p className="fr-eyebrow">Example</p>
              <h3>{e.who}</h3>
              <p className="fr-label">Before</p>
              <div className="fr-text">{e.before}</div>
              <hr />
              <p className="fr-label fr-label--g">After</p>
              <div className="fr-text">{e.after}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="fr-sec fr-two">
        <div>
          <p className="fr-eyebrow">On the call</p>
          <h2>What happens</h2>
        </div>
        <ol className="fr-steps">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className="fr-n">{s.n}</span>
              <div>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="fr-sec fr-two">
        <div>
          <p className="fr-eyebrow">Before you book</p>
          <h2>Questions</h2>
        </div>
        <div className="fr-faq">
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="fr-final">
        <p className="fr-step fr-step--c">Step 1 of 2</p>
        <BookButton />
        <p className="fr-strong">Phone or video, you choose when you book.</p>
        <p className="fr-dim">
          You will land on my calendar. Pick a time, you get a Google Meet link and a confirmation email.
        </p>
        <p className="fr-sub">Only I see your link. No sales emails unless you ask.</p>
        <p className="fr-sub">After the call I email you the finished wording. That is all.</p>
      </section>

      <footer className="fr-foot">
        <span>
          Prefer to try it yourself? <a href="/linkedincoach">Free guides</a>
        </span>
        <span>
          Your details stay with me. For more help, find me at <a href="https://ocidm.io">OCIDM</a>.
        </span>
      </footer>
    </div>
  );
}
