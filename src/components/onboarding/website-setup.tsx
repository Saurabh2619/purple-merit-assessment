"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
  CreditCardIcon,
  ImageIcon,
  LinkSimpleIcon,
} from "@phosphor-icons/react";
import { SitePreview } from "@/components/onboarding/site-preview";
import { readProfile, saveSiteLook } from "@/lib/profile";

const colors = [
  { name: "Purple", value: "#592eff" },
  { name: "Charcoal", value: "#000100" },
  { name: "Orange", value: "#ff4d00" },
  { name: "Red", value: "#e9281f" },
];

const fonts = [
  { name: "Geist", family: "var(--font-geist)" },
  { name: "Figtree", family: "var(--font-figtree)" },
  { name: "DM Sans", family: "var(--font-dm-sans)" },
  { name: "Urbanist", family: "var(--font-urbanist)" },
];

const perks = [
  { icon: ImageIcon, text: "Post exclusive content for your subscribers" },
  { icon: CreditCardIcon, text: "Sell memberships & one-off unlocks" },
  { icon: LinkSimpleIcon, text: "Replace every other bio link with this one" },
];

const subscribe = () => () => {};

export function WebsiteSetup() {
  const router = useRouter();
  const [color, setColor] = useState(colors[0]);
  const [font, setFont] = useState(fonts[0]);
  const username = useSyncExternalStore(
    subscribe,
    () => readProfile().username || "aanya",
    () => "aanya",
  );

  function finish() {
    saveSiteLook({ color: color.value, font: font.name });
    router.push("/bookings/intro");
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1440px] bg-white px-4 pt-10 pb-16 xl:min-h-[1168px] xl:pr-[57px] xl:pl-12">
      <h1 className="text-center font-body text-[26px] leading-9 font-bold text-text-primary sm:text-[30px]">
        Here&apos;s your website
      </h1>
      <p className="mt-1 text-center font-body text-[15px] leading-[18px] text-text-secondary">
        Preview and customize the look — you can always change this later.
      </p>

      <div className="mt-[42px] grid gap-[23px] lg:grid-cols-[minmax(0,800fr)_minmax(0,512fr)]">
        <SitePreview
          username={username}
          color={color.value}
          fontFamily={font.family}
        />

        <div className="flex flex-col gap-[13px] font-body lg:pt-1">
          <section
            aria-labelledby="customise-title"
            className="flex flex-col gap-6 rounded-2xl border border-border-default bg-white p-5 shadow-panel sm:p-7 lg:h-[574px]"
          >
            <h2
              id="customise-title"
              className="text-xl leading-6 font-bold text-text-primary"
            >
              Make it yours
            </h2>
            <p className="text-[13px] leading-4 text-text-secondary">
              Pick a look for your site. You can change this anytime.
            </p>
            <p
              id="color-label"
              className="text-[13px] leading-4 font-medium text-text-secondary"
            >
              Color
            </p>
            <div
              role="group"
              aria-labelledby="color-label"
              className="flex gap-4"
            >
              {colors.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  aria-pressed={option === color}
                  onClick={() => setColor(option)}
                  className="flex w-12 flex-col items-center gap-1.5 text-[11px] leading-[13px] text-text-tertiary"
                >
                  <span
                    className={`flex size-12 items-center justify-center rounded-full border-2 ${
                      option === color
                        ? "border-[#17171c]"
                        : "border-transparent"
                    }`}
                  >
                    <span
                      style={{ background: option.value }}
                      className="size-9 rounded-full"
                    />
                  </span>
                  {option.name}
                </button>
              ))}
            </div>
            <p
              id="font-label"
              className="text-[13px] leading-4 font-medium text-text-secondary"
            >
              Font
            </p>
            <div
              role="group"
              aria-labelledby="font-label"
              className="flex flex-col gap-2.5"
            >
              {fonts.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  aria-pressed={option === font}
                  onClick={() => setFont(option)}
                  className={`flex items-center gap-3 rounded-[10px] bg-surface-muted py-2.5 text-[13px] leading-4 text-text-primary ${
                    option === font
                      ? "h-[46px] border-[1.5px] border-[#17171c] px-3.5"
                      : "h-[44px] border border-border-default px-3.5"
                  }`}
                >
                  <span
                    style={{ fontFamily: option.family }}
                    className="text-lg leading-[22px]"
                  >
                    Aa
                  </span>
                  {option.name}
                </button>
              ))}
            </div>
          </section>

          <ul className="flex flex-col gap-6 rounded-2xl border border-border-default bg-white p-5 text-base leading-[19px] text-text-secondary shadow-panel sm:p-7 xl:h-[172px]">
            {perks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon
                  size={19}
                  className="shrink-0 text-text-primary"
                  aria-hidden
                />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-[42px] flex flex-col gap-[17px] sm:flex-row">
        <button
          type="button"
          onClick={finish}
          className="h-16 rounded-lg bg-brand px-5 font-body text-base leading-6 font-medium text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-[278px]"
        >
          Complete Building the Website
        </button>
        <button
          type="button"
          onClick={() => router.push("/bookings/intro")}
          className="h-16 rounded-lg border border-border-default bg-surface-subtle px-5 font-body text-base leading-6 font-medium text-text-primary transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:w-[217px]"
        >
          Skip to Dashboard
        </button>
      </div>
    </main>
  );
}
