import type { Metadata } from "next";
import ReportClient from "./ReportClient";
import "../linkedincoach.css";

export const metadata: Metadata = {
  title: "Your LinkedIn first impression report",
  robots: { index: false },
};

export default function ReportPage() {
  return (
    <div className="lc">
      <div className="lc-wrap">
        <ReportClient />
      </div>
    </div>
  );
}
