import type { Metadata } from "next";
import { Suspense } from "react";
import { AvailabilityPage } from "@/components/availability/availability-page";

export const metadata: Metadata = { title: "Availability | Creators.app" };

export default function Page() {
  return (
    <Suspense>
      <AvailabilityPage />
    </Suspense>
  );
}
