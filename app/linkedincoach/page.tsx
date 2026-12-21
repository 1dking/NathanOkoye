import type { Metadata } from "next";
import LinkedInCoach from "./LinkedInCoach";
import "./linkedincoach.css";

export const metadata: Metadata = {
  title: "What did they see? Your LinkedIn first impression",
  description:
    "Paste your LinkedIn link. We read your profile the way a stranger does, tell you what they walk away thinking, and rewrite the parts that cost you. Free, about two minutes.",
  alternates: { canonical: "https://nathanokoye.com/linkedincoach" },
};

export default function LinkedInCoachPage() {
  return (
    <div className="lc">
      <div className="lc-wrap">
        <LinkedInCoach />
      </div>
    </div>
  );
}
