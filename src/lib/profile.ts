/** Creator profile and site look, kept in localStorage (no backend). */

import { currentUser, hasLoggedOut } from "@/lib/mock-auth";

/** One profile per signed-in user, so coming back skips the setup. */
const PROFILES_KEY = "creators.profiles";
/** Where a single profile was kept before; still read for that browser. */
const OLD_PROFILE_KEY = "creators.profile";
const SITE_KEY = "creators.site";

export type Profile = {
  firstName: string;
  lastName: string;
  username: string;
  photo: string;
};

export type SiteLook = { color: string; font: string };

/** Usernames that behave as already registered. */
const TAKEN = ["maya", "mayachen", "admin", "creator", "creators"];

export function isUsernameTaken(username: string) {
  return TAKEN.includes(username);
}

export function cleanUsername(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9._]/g, "")
    .slice(0, 30);
}

export function suggestUsernames(username: string, lastName: string) {
  const last = cleanUsername(lastName);
  return last
    ? [`${username}.${last}`, `${username}_${last[0]}`, `its${username}`]
    : [`${username}.official`, `${username}_`, `its${username}`];
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or unavailable; the demo still continues.
  }
}

function read<T>(key: string): Partial<T> {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

export function saveProfile(profile: Profile) {
  const all = read<Record<string, Profile>>(PROFILES_KEY);
  save(PROFILES_KEY, { ...all, [currentUser()]: profile });
}

/** Ties a profile saved by an earlier version to the user it belongs to. */
function adoptOldProfile() {
  const old = read<Profile>(OLD_PROFILE_KEY);
  if (!old.username || !currentUser()) return;
  if (!read<Record<string, Profile>>(PROFILES_KEY)[currentUser()]) {
    saveProfile(old as Profile);
  }
  try {
    localStorage.removeItem(OLD_PROFILE_KEY);
  } catch {
    // Storage can be unavailable.
  }
}

export function readProfile(): Partial<Profile> {
  adoptOldProfile();
  return read<Record<string, Profile>>(PROFILES_KEY)[currentUser()] ?? {};
}

/**
 * Where a dashboard page should send this visitor, or "" to stay. Someone who
 * never signed in stays and sees the demo creator, so shared links work.
 */
export function dashboardRedirect() {
  if (currentUser()) return readProfile().username ? "" : "/onboarding/profile";
  const known = Object.keys(read(PROFILES_KEY)).length > 0;
  return hasLoggedOut() || known ? "/login" : "";
}

/** First visit goes through setup; after that straight to Bookings. */
export const startPage = () =>
  readProfile().username ? "/bookings" : "/onboarding/profile";
export const saveSiteLook = (look: SiteLook) => save(SITE_KEY, look);

export type Account = {
  username: string;
  initials: string;
  name: string;
  email: string;
};

/**
 * The signed-in creator as one string, so it can be a stable
 * useSyncExternalStore snapshot. Empty when nobody has signed up.
 */
export function readAccountKey() {
  const profile = readProfile();
  if (!profile.username) return "";
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ");
  const account: Account = {
    username: profile.username,
    initials: name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    name,
    email: currentUser(),
  };
  return JSON.stringify(account);
}
