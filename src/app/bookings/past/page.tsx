import type { Metadata } from "next";
import { SectionPage } from "@/components/dashboard/section-page";

export const metadata: Metadata = { title: "Past calls | Creators.app" };

export default function Page() {
  return <SectionPage section="past" />;
}
