/** Creator profile and site look, kept in localStorage (no backend). */

const PROFILE_KEY = "creators.profile";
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

export const saveProfile = (profile: Profile) => save(PROFILE_KEY, profile);
export const readProfile = () => read<Profile>(PROFILE_KEY);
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
  let user = "";
  try {
    user = JSON.parse(localStorage.getItem("creators.session") ?? "{}").user ?? "";
  } catch {
    user = "";
  }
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
    email: user,
  };
  return JSON.stringify(account);
}
