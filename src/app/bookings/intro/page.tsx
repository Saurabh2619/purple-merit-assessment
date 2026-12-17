import type { Metadata } from "next";
import { BookingsIntro } from "@/components/bookings/bookings-intro";

export const metadata: Metadata = { title: "Bookings | Creators.app" };

export default function Page() {
  return <BookingsIntro />;
}
