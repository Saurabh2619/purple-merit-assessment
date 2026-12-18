"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AppleLogoIcon,
  ArrowLeftIcon,
  DeviceMobileIcon,
  EnvelopeIcon,
} from "@phosphor-icons/react";
import { PrimaryButton } from "@/components/ui/button";
import { FieldError, TextField } from "@/components/ui/text-field";
import { AuthShell } from "@/components/auth/auth-shell";
import { OtpInput, emptyOtp } from "@/components/auth/otp-input";
import { GoogleIcon } from "@/components/auth/social-icons";
import {
  changeAccountPassword,
  currentUser,
  DEMO_EMAIL,
  DEMO_OTP,
  accountExists,
  checkPassword,
  createAccount,
  formatPhone,
  isStrongPassword,
  isValidEmail,
  phoneDigits,
  startSession,
} from "@/lib/mock-auth";
import { readProfile, startPage } from "@/lib/profile";

type Step =
  | "email"
  | "phone"
  | "password"
  | "create"
  | "reset"
  | "inbox"
  | "new-password"
  | "otp";

type FlowState = {
  step: Step;
  email?: string;
  phone?: string;
  password?: string;
  otp?: string;
  error?: boolean;
};

const NEW_EMAIL = "new.creator@example.com";

/** Lets a reviewer open any designed state directly: /login?view=otp-error */
const views: Record<string, FlowState> = {
  email: { step: "email" },
  "email-filled": { step: "email", email: DEMO_EMAIL },
  "email-error": { step: "email", email: "aanya.kapoor", error: true },
  phone: { step: "phone" },
  "phone-filled": { step: "phone", phone: "9876543210" },
  password: { step: "password", email: DEMO_EMAIL },
  "password-filled": {
    step: "password",
    email: DEMO_EMAIL,
    password: "password",
  },
  "password-error": {
    step: "password",
    email: DEMO_EMAIL,
    password: "password",
    error: true,
  },
  create: { step: "create", email: NEW_EMAIL },
  "create-filled": { step: "create", email: NEW_EMAIL, password: "Strong@1" },
  "create-error": {
    step: "create",
    email: NEW_EMAIL,
    password: "weak123",
    error: true,
  },
  reset: { step: "reset", email: DEMO_EMAIL },
  inbox: { step: "inbox", email: DEMO_EMAIL },
  otp: { step: "otp", phone: "9876543210" },
  "otp-filled": { step: "otp", phone: "9876543210", otp: "482916" },
  "otp-error": {
    step: "otp",
    phone: "9876543210",
    otp: "482916",
    error: true,
  },
};

const cardOffset: Record<Step, number> = {
  email: 305.5,
  phone: 218,
  password: 229,
  create: 213,
  reset: 229,
  inbox: 229,
  "new-password": 213,
  otp: 193,
};

const RESEND_SECONDS = 30;

export function LoginFlow() {
  const asked = useSearchParams().get("view");
  const view = asked ?? "email";
  const router = useRouter();
  const [visit, setVisit] = useState(0);

  // Pages stay in memory after leaving; a new visit starts with an empty form.
  useEffect(() => () => setVisit((count) => count + 1), []);

  // Someone who is already signed in does not need this page.
  useEffect(() => {
    if (!asked && currentUser()) router.replace(startPage());
  }, [asked, router]);

  return <Flow key={`${view}-${visit}`} initial={views[view] ?? views.email} />;
}

function Flow({ initial }: { initial: FlowState }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(initial.step);
  const [email, setEmail] = useState(initial.email ?? "");
  const [phone, setPhone] = useState(initial.phone ?? "");
  const [password, setPassword] = useState(initial.password ?? "");
  const [otp, setOtp] = useState(() =>
    initial.otp ? [...initial.otp] : emptyOtp(),
  );
  const [error, setError] = useState(initial.error ?? false);

  function goTo(next: Step) {
    setError(false);
    setPassword("");
    setOtp(emptyOtp());
    setStep(next);
  }

  function finish(user: string) {
    readProfile();
    startSession(user);
    router.push(startPage());
  }

  function submitEmail(event: FormEvent) {
    event.preventDefault();
    if (!isValidEmail(email)) return setError(true);
    setEmail(email.trim());
    goTo(accountExists(email) ? "password" : "create");
  }

  function submitPhone(event: FormEvent) {
    event.preventDefault();
    if (phone.length === 10) goTo("otp");
  }

  function submitPassword(event: FormEvent) {
    event.preventDefault();
    if (!checkPassword(email, password)) return setError(true);
    finish(email);
  }

  function submitNewAccount(event: FormEvent) {
    event.preventDefault();
    if (!isStrongPassword(password)) return setError(true);
    if (step === "new-password") changeAccountPassword(email, password);
    else createAccount(email, password);
    finish(email);
  }

  function submitOtp(event: FormEvent) {
    event.preventDefault();
    if (otp.join("") !== DEMO_OTP) return setError(true);
    finish(formatPhone(phone));
  }

  function changePassword(value: string) {
    setPassword(value);
    setError(false);
  }

  const emailBar = <EmailBar email={email} onEdit={() => goTo("email")} />;

  return (
    <AuthShell
      offset={cardOffset[step]}
      backdrop={step === "email" || step === "phone" ? "light" : "strong"}
    >
      {step === "email" && (
        <>
          <form
            noValidate
            onSubmit={submitEmail}
            className="flex flex-col gap-6 px-6 pt-12 pb-8 sm:px-12"
          >
            <Welcome />
            <div className="flex items-center justify-between text-base leading-6 font-semibold">
              <label htmlFor="email" className="text-text-primary">
                Email
              </label>
              <SwitchButton onClick={() => goTo("phone")}>
                <DeviceMobileIcon size={16} aria-hidden />
                Use Mobile Number
              </SwitchButton>
            </div>
            <TextField
              key="email"
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              value={email}
              invalid={error}
              aria-describedby={error ? "email-error" : undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                setError(false);
              }}
            />
            {error && (
              <FieldError id="email-error">
                Please enter a valid email address.
              </FieldError>
            )}
            <PrimaryButton type="submit" disabled={!email.trim()}>
              Continue with Email
            </PrimaryButton>
          </form>
          <div className="flex flex-col gap-3 border-t border-surface-muted px-6 pt-8 pb-12 sm:px-12">
            <SocialButton onClick={() => finish("google")}>
              <GoogleIcon />
              Sign in with Google
            </SocialButton>
            <SocialButton onClick={() => finish("apple")}>
              <AppleLogoIcon size={20} weight="fill" color="#000" aria-hidden />
              Sign in with Apple
            </SocialButton>
          </div>
        </>
      )}

      {step === "phone" && (
        <form
          noValidate
          onSubmit={submitPhone}
          className="flex flex-col gap-6 px-6 pt-12 pb-[33px] sm:px-12"
        >
          <Welcome />
          <div className="flex items-center justify-between text-base leading-6 font-semibold">
            <label htmlFor="phone" className="text-text-primary">
              Mobile number
            </label>
            <SwitchButton onClick={() => goTo("email")}>
              <EnvelopeIcon size={16} aria-hidden />
              Use Email
            </SwitchButton>
          </div>
          <TextField
            key="phone"
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            value={formatPhone(phone)}
            onChange={(event) => setPhone(phoneDigits(event.target.value))}
          />
          <PrimaryButton type="submit" disabled={phone.length !== 10}>
            Send Code
          </PrimaryButton>
        </form>
      )}

      {step === "password" && (
        <StepForm onSubmit={submitPassword} onBack={() => goTo("email")}>
          {emailBar}
          <StepHeading title="Enter your password">
            Welcome back! Enter your password to continue.
          </StepHeading>
          <div className="flex flex-col gap-2">
            <TextField
              id="password"
              type="password"
              aria-label="Password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              invalid={error}
              aria-describedby={error ? "password-error" : undefined}
              onChange={(event) => changePassword(event.target.value)}
            />
            {error && (
              <FieldError id="password-error">
                Incorrect password. Try again or reset it.
              </FieldError>
            )}
            <button
              type="button"
              onClick={() => goTo("reset")}
              className="self-end text-base leading-6 font-semibold text-ink hover:underline"
            >
              Forgot password?
            </button>
          </div>
          <PrimaryButton type="submit" disabled={!password}>
            Log In
          </PrimaryButton>
        </StepForm>
      )}

      {(step === "create" || step === "new-password") && (
        <StepForm
          onSubmit={submitNewAccount}
          onBack={() => goTo(step === "create" ? "email" : "inbox")}
        >
          {emailBar}
          {step === "create" ? (
            <StepHeading title="Create a password">
              You&apos;re creating a new Creators.app account.
            </StepHeading>
          ) : (
            <StepHeading title="Set a new password">
              You&apos;ll use it the next time you log in.
            </StepHeading>
          )}
          <div className="flex flex-col gap-3">
            <TextField
              id="new-password"
              type="password"
              aria-label="New password"
              autoComplete="new-password"
              placeholder={
                step === "create" ? "Create a password" : "New password"
              }
              value={password}
              defaultVisible={initial.password === "weak123"}
              invalid={error}
              aria-describedby={error ? "create-error" : "create-hint"}
              onChange={(event) => changePassword(event.target.value)}
              onBlur={() =>
                setError(password !== "" && !isStrongPassword(password))
              }
            />
            {error ? (
              <FieldError id="create-error">
                Password must be 8+ characters and include a letter, a number,
                and a symbol.
              </FieldError>
            ) : (
              <p
                id="create-hint"
                className="font-body text-xs leading-[15px] text-text-secondary"
              >
                Use 8+ characters with a mix of letters, numbers &amp; symbols.
              </p>
            )}
          </div>
          <PrimaryButton type="submit" disabled={!isStrongPassword(password)}>
            {step === "create" ? "Create Account" : "Save and Log In"}
          </PrimaryButton>
        </StepForm>
      )}

      {step === "reset" && (
        <StepForm
          onSubmit={(event) => {
            event.preventDefault();
            goTo("inbox");
          }}
          onBack={() => goTo("password")}
        >
          {emailBar}
          <StepHeading title="Reset your password">
            We&apos;ll send a reset link to the email above.
          </StepHeading>
          <PrimaryButton type="submit">Send Reset Link</PrimaryButton>
        </StepForm>
      )}

      {step === "inbox" && (
        <StepForm
          onSubmit={(event) => {
            event.preventDefault();
            goTo("password");
          }}
          onBack={() => goTo("reset")}
        >
          {emailBar}
          <StepHeading title="Check your inbox">
            We&apos;ve sent a password reset link to {email}.
          </StepHeading>
          <PrimaryButton type="submit">Back to Log In</PrimaryButton>
          <p className="font-body text-[13px] leading-4 text-text-secondary">
            Didn&apos;t get it?{" "}
            <button
              type="button"
              onClick={() => goTo("reset")}
              className="hover:underline"
            >
              Resend link
            </button>
          </p>
          {initial.step === "inbox" ? null : (
            <p className="font-body text-[13px] leading-[18px] text-text-secondary">
              This demo doesn&apos;t send emails.{" "}
              <button
                type="button"
                onClick={() => goTo("new-password")}
                className="font-semibold text-ink underline"
              >
                Open the reset link
              </button>
            </p>
          )}
        </StepForm>
      )}

      {step === "otp" && (
        <StepForm onSubmit={submitOtp} onBack={() => goTo("phone")}>
          <StepHeading title="Enter verification code">
            We sent a 6-digit code to {formatPhone(phone)}.
          </StepHeading>
          <OtpInput
            value={otp}
            invalid={error}
            describedBy={error ? "otp-error" : undefined}
            onChange={(value) => {
              setOtp(value);
              setError(false);
            }}
          />
          {error && (
            <FieldError id="otp-error">
              That code didn&apos;t match. Try again.
            </FieldError>
          )}
          <ResendCode
            onResend={() => {
              setOtp(emptyOtp());
              setError(false);
            }}
          />
          <PrimaryButton type="submit" disabled={otp.includes("")}>
            Verify
          </PrimaryButton>
        </StepForm>
      )}
    </AuthShell>
  );
}

function Welcome() {
  return (
    <>
      <div
        aria-hidden
        className="checker size-[72px] shrink-0 self-center rounded-full"
      />
      <div className="flex flex-col gap-1 text-center">
        <h1 className="text-xl leading-7 font-semibold text-text-primary">
          Welcome to Creators.app
        </h1>
        <p className="text-base leading-6 text-text-secondary">
          Please sign in or sign up below.
        </p>
      </div>
    </>
  );
}

function SwitchButton(props: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary"
      {...props}
    />
  );
}

function SocialButton(props: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      className="flex h-[42px] w-full items-center justify-center gap-2.5 rounded-xl border border-border-default bg-surface-subtle text-base leading-6 font-semibold text-text-primary transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      {...props}
    />
  );
}

function StepForm({
  onSubmit,
  onBack,
  children,
}: {
  onSubmit: (event: FormEvent) => void;
  onBack: () => void;
  children: ReactNode;
}) {
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-6 px-6 py-12 sm:px-12"
    >
      <button
        type="button"
        aria-label="Back"
        onClick={onBack}
        className="size-4 self-start text-text-secondary hover:text-text-primary"
      >
        <ArrowLeftIcon size={16} />
      </button>
      {children}
    </form>
  );
}

function StepHeading({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-lg leading-7 font-medium text-text-primary">
        {title}
      </h1>
      <p className="text-base leading-6 break-words text-text-secondary">
        {children}
      </p>
    </div>
  );
}

function EmailBar({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="flex h-14 items-center justify-between gap-4 rounded-lg bg-surface-muted px-4 text-base leading-6">
      <span className="truncate text-text-primary">{email}</span>
      <button
        type="button"
        onClick={onEdit}
        className="font-semibold text-ink hover:underline"
      >
        Edit
      </button>
    </div>
  );
}

function ResendCode({ onResend }: { onResend: () => void }) {
  const [seconds, setSeconds] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  return (
    <p className="text-center font-body text-xs leading-4 text-text-secondary">
      Didn&apos;t get a code?{" "}
      {seconds > 0 ? (
        <span className="font-medium text-text-primary">
          Resend in 00:{String(seconds).padStart(2, "0")}
        </span>
      ) : (
        <button
          type="button"
          onClick={() => {
            onResend();
            setSeconds(RESEND_SECONDS);
          }}
          className="font-medium text-text-primary hover:underline"
        >
          Resend code
        </button>
      )}
    </p>
  );
}
