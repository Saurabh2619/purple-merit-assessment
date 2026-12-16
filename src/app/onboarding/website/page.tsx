import type { Metadata } from "next";
import { DM_Sans, Figtree, Urbanist } from "next/font/google";
import { WebsiteSetup } from "@/components/onboarding/website-setup";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const urbanist = Urbanist({ variable: "--font-urbanist", subsets: ["latin"] });

export const metadata: Metadata = { title: "Your website | Creators.app" };

export default function WebsitePage() {
  return (
    <div
      className={`${figtree.variable} ${dmSans.variable} ${urbanist.variable}`}
    >
      <WebsiteSetup />
    </div>
  );
}
