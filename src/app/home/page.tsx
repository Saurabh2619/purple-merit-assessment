import type { Metadata } from "next";
import { Suspense } from "react";
import { HomePage } from "@/components/dashboard/home-page";

export const metadata: Metadata = { title: "Home | Creators.app" };

export default function Page() {
  return (
    <Suspense>
      <HomePage />
    </Suspense>
  );
}
