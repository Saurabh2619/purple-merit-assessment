/** Mock auth. There is no backend: accounts live in localStorage. */

const ACCOUNTS_KEY = "creators.accounts";
const SESSION_KEY = "creators.session";

export const DEMO_EMAIL = "aanya@example.com";
export const DEMO_PASSWORD = "Creator@123";
export const DEMO_OTP = "123456";

type Accounts = Record<string, string>;

function readAccounts(): Accounts {
  const seeded: Accounts = { [DEMO_EMAIL]: DEMO_PASSWORD };
  try {
    const saved = localStorage.getItem(ACCOUNTS_KEY);
    return saved ? { ...seeded, ...JSON.parse(saved) } : seeded;
  } catch {
    return seeded;
  }
}

const normalise = (email: string) => email.trim().toLowerCase();

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function accountExists(email: string) {
  return Object.hasOwn(readAccounts(), normalise(email));
}

export function checkPassword(email: string, password: string) {
  const accounts = readAccounts();
  const key = normalise(email);
  return Object.hasOwn(accounts, key) && accounts[key] === password;
}

export function isStrongPassword(password: string) {
  return (
    password.length >= 8 &&
    /[a-z]/i.test(password) &&
    /\d/.test(password) &&
    /[^a-z\d\s]/i.test(password)
  );
}

export function createAccount(email: string, password: string) {
  const accounts = { ...readAccounts(), [normalise(email)]: password };
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Storage can be unavailable (private mode); the demo still continues.
  }
}

export function startSession(user: string) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ user }));
  } catch {
    // See createAccount.
  }
}

/** Who is signed in, or "" when nobody is. */
export function currentUser(): string {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? "{}")?.user ?? "";
  } catch {
    return "";
  }
}

/** Keeps an empty session, which tells "logged out" from "never signed in". */
export const endSession = () => startSession("");

export function hasLoggedOut() {
  try {
    return localStorage.getItem(SESSION_KEY) !== null && !currentUser();
  } catch {
    return false;
  }
}

/** Sets a new password for an account that already exists. */
export const changeAccountPassword = createAccount;

/** Keeps the 10 local digits from typed or pasted Indian numbers. */
export function phoneDigits(value: string) {
  let digits = value.replace(/^\s*\+91/, "").replace(/\D/g, "");
  if (digits.length > 10) digits = digits.replace(/^(91|0)/, "");
  return digits.slice(0, 10);
}

export function formatPhone(digits: string) {
  if (!digits) return "";
  return `+91 ${digits.slice(0, 5)}${digits.length > 5 ? ` ${digits.slice(5)}` : ""}`;
}
