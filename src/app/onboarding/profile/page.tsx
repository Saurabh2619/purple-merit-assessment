import type { Metadata } from "next";
import { Suspense } from "react";
import { ProfileFlow } from "@/components/onboarding/profile-flow";

export const metadata: Metadata = {
  title: "Complete your profile | Creators.app",
};

export default function ProfilePage() {
  return (
    <Suspense>
      <ProfileFlow />
    </Suspense>
  );
}
