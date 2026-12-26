import type { Metadata } from "next";
import "./free-review.css";

const BOOK_URL = "https://www.arivio.io/book/nate";

export const metadata: Metadata = {
  title: "Free 30-minute call",
  description:
    "You keep posting on LinkedIn and the people you want to reach aren’t answering. In 30 minutes we pick one person and write a comment and a private note together. Free, by phone or video, no pitch.",
  alternates: { canonical: "https://nathanokoye.com/free-review" },
};

const EXAMPLES = [
  {
    key: "consultants",
    who: "Business consultants",
    yours:
      "“I posted about which quotes the crew can send without checking with the boss. A few other consultants liked it. I didn’t hear from a single owner.”",
    theirs:
      "Then you see an owner’s post about quoting jobs from the cottage. The crew did the estimates. The owner had to sign off on every one.",
    before: "I help owners get their time back. Do you have 15 minutes for a call?",
    comment: "Of all the quotes you approved from the cottage, how many did you have to change?",
    note: "I asked about those quotes on your cottage post. Is there a job you’d be comfortable letting the crew quote without you?",
  },
  {
    key: "solo",
    who: "Solopreneurs",
    yours:
      "“I’m a bookkeeper. I posted a timesheet that lets you see how many hours went into each job. Two bookkeepers asked for a copy. No contractors did.”",
    theirs:
      "A contractor you’d like to work with posts photos of two identical decks. The second took a day longer because the crew carried every board through the house.",
    before: "I do bookkeeping for contractors. Are you looking for a bookkeeper?",
    comment:
      "I can’t tell those decks apart. When you quoted the second one, did you know you’d have to carry every board through the house?",
    note: "I asked about getting the boards into the yard. Do you track the crew’s hours by job so you can compare what those two decks cost you?",
  },
  {
    key: "nonprofit",
    who: "Nonprofit groups",
    yours:
      "“We asked on LinkedIn for two people to serve breakfast at school on Tuesdays. A few parents shared the post. Nobody signed up.”",
    theirs: "A local grocer posts that staff want to volunteer before work. The store opens at eight.",
    before: "We’re looking for volunteers for our breakfast program. Can I send you the details?",
    comment: "Your staff want to volunteer before work, and the store opens at eight. How early could they start?",
    note: "I asked how early your staff could start. I run the school breakfast program nearby. Would six to seven on Tuesdays work for them?",
  },
];

const STEPS = [
  {
    n: "01",
    h: "Who do you want to talk to?",
    p: "Let’s pick one person. What problem have they told you about? How did they describe it? If you’re still trying to figure that out, I’ll help you sort out what you know and what you could ask.",
  },
  {
    n: "02",
    h: "What will they see if they click on your name?",
    p: "I’ll show you up to two things I noticed on your LinkedIn profile and one page of your website. Using the made-up consultant example above, say you’re the consultant. Your website explains how you help owners take a week off. Would the owner at the cottage know that from your LinkedIn headline?",
  },
  {
    n: "03",
    h: "Let’s write it together",
    p: "We pick one of their posts, write a comment you’d really make, and draft the private note that goes with it.",
  },
];

const FAQ = [
  [
    "What if I don’t know who to reach?",
    "Tell me about someone you’d gladly work with again. What did they ask you the first time you spoke? I’d start there.",
  ],
  [
    "What do you look at before we talk?",
    "Once you book, I’ll take a look at your public LinkedIn profile and one page on your website so we use our time well. I’ll start by asking if I’ve understood what you do and who you help.",
  ],
  ["Is it really free?", "Yes. The full 30 minutes are free. I’ll only talk about paid work if you ask me."],
  [
    "What if they don’t post?",
    "Have they commented on somebody else’s post? We can start with what they said there. If there’s nothing to go on, let’s pick someone else for the call.",
  ],
  [
    "Will they write back?",
    "I can’t promise you that. You’ll leave with a comment and a note you’ve helped write. You decide when to use them.",
  ],
  [
    "What if they’ve already written back?",
    "Show me what they said. In the made-up grocer example, say the grocer tells you the staff can start at six but need to leave by seven. I’d ask what a volunteer can get done in that hour before I asked anyone to sign up.",
  ],
];

function BookButton({ className = "" }: { className?: string }) {
  return (
    <a className={`fr-btn ${className}`} href={BOOK_URL}>
      Book my free call <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function FreeReviewPage() {
  return (
    <div className="fr">
      <div className="fr-herobg" role="img" aria-label="Illustration of Nathan Okoye holding a browser card">
        <section className="fr-hero">
          <div className="fr-hero-text">
            <p className="fr-eyebrow">Free 30-minute call with Nate Okoye</p>
            <h1>
              <span className="fr-l">You keep posting.</span>{" "}
              <span className="fr-l">
                The people you want to <em>reach</em>
              </span>{" "}
              <span className="fr-l">aren’t answering.</span>
            </h1>
            <p className="fr-lead">
              Who were you hoping to hear from? In 30 minutes, you and I will pick one person on LinkedIn and write a
              comment on their post and a private note you can send them.
            </p>
            <div className="fr-cta-row">
              <BookButton />
            </div>
            <p className="fr-dim">Choose phone or video when you book.</p>
          </div>
          <p className="fr-caption">
            <strong>Nate Okoye</strong>
            <span>I teach business owners and nonprofit teams how to get more out of LinkedIn.</span>
          </p>
        </section>
      </div>

      <section className="fr-strip fr-strip--col">
        <p>
          Still waiting for a comment from a potential client, a donor or a partner? You can go to their LinkedIn page
          and see what they’ve been posting about.
        </p>
        <p>
          On November 25, 2026, I checked my LinkedIn numbers. A typical post of mine got <strong>10 to 25 impressions</strong>.
          From October 15 to December 23, 2026, my tracker logged <strong>98 people I messaged and 55 who wrote back</strong>.
          That only covers what the tracker recorded. Most of those replies were a short thanks or some shop talk, so they
          aren’t comparable to the studies below.
        </p>
        <p>Here’s what two studies using data from LinkedIn tool vendors found.</p>
        <p>
          In 2025, AuthoredUp looked at 3 million LinkedIn posts from more than 30,000 personal profiles. The typical
          post reached <strong>more than 47% fewer people</strong> by the end of May 2025 than in June 2024, down from 1,211
          people to 636.
        </p>
        <p>
          In its 2026 study, Belkins looked at 11.5 million LinkedIn connection requests sent in 2025, using its own
          campaigns and data from Expandi, a LinkedIn automation tool. Among people who accepted,{" "}
          <strong>8.2% replied when the request had a personal note</strong> and <strong>5.3% when it didn’t</strong>.
        </p>
        <p>
          I like to comment first. I’ve had people pick up the conversation in private. Neither study tested whether
          commenting first gets more replies.
        </p>
      </section>

      <section className="fr-sec">
        <p className="fr-eyebrow">Who it’s for</p>
        <h2>Posting and hearing nothing</h2>
        <p className="fr-intro">
          You post about the work you do. A few people you work with like it. You check the comments again that evening.
          Still nothing from the people you’d like to work with.
        </p>
        <p className="fr-intro">
          Who did you have in mind when you wrote it? Let’s read something they’ve written. You might already have a
          question you’d like to ask them.
        </p>
        <div className="fr-cards">
          {EXAMPLES.map((e) => (
            <article className="fr-card" key={e.key}>
              <p className="fr-eyebrow">Made-up example</p>
              <h3>{e.who}</h3>
              <p className="fr-quote">{e.yours}</p>
              <p className="fr-text">{e.theirs}</p>
              <p className="fr-label">Before, first note</p>
              <div className="fr-text">{e.before}</div>
              <hr />
              <p className="fr-label fr-label--g">After, comment</p>
              <div className="fr-text">{e.comment}</div>
              <p className="fr-label fr-label--g">After, private note</p>
              <div className="fr-text">{e.note}</div>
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
        <h2 className="fr-final-h">Who came to mind while you were reading this?</h2>
        <p className="fr-strong">If you’ve got their post handy, bring it along. Let’s work out what you’d say to them.</p>
        <BookButton />
        <p className="fr-dim">
          Choose phone or video. I take calls Monday to Thursday, 9 am to 5 pm and 5 pm to 9 pm, Toronto time.
        </p>
      </section>

      <footer className="fr-foot">
        <span>
          Want to try it yourself? <a href="/linkedincoach">Start with my free LinkedIn guides</a>.
        </span>
      </footer>
    </div>
  );
}
