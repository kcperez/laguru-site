import type { Metadata } from "next";
import DocumentaryGate from "@/components/DocumentaryGate";

export const metadata: Metadata = {
  title: "The Documentary",
  alternates: { canonical: "/documentary" },
  description:
    "An exclusive look behind the music, the journey, and the woman behind La Guru.",
};

export default function DocumentaryPage() {
  return <DocumentaryGate />;
}
