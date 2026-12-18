"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { WarningIcon } from "@phosphor-icons/react";
import { AuthShell } from "@/components/auth/auth-shell";
import { PrimaryButton } from "@/components/ui/button";
import { FieldError, TextField } from "@/components/ui/text-field";
import {
  CropDialog,
  UploadFailedDialog,
} from "@/components/onboarding/photo-dialog";
import {
  cleanUsername,
  isUsernameTaken,
  readProfile,
  saveProfile,
  suggestUsernames,
  type Profile,
} from "@/lib/profile";

const MAX_BYTES = 5 * 1024 * 1024;
const SAMPLE_PHOTO = "/images/hero.jpg";

const photoErrors = {
  large: "This file is too large. Please use a PNG or JPG under 5MB.",
  type: "This file type isn't supported. Please use a PNG or JPG under 5MB.",
  required: "A profile photo is required",
};

const noop = () => () => {};

type PhotoError = keyof typeof photoErrors;
type Dialog = "crop" | "failed" | null;

type ViewState = {
  filled?: boolean;
  photo?: string;
  photoError?: PhotoError;
  taken?: boolean;
  dialog?: Dialog;
};

/** Opens any designed state directly: /onboarding/profile?view=crop */
const views: Record<string, ViewState> = {
  empty: {},
  filled: { filled: true },
  photo: { filled: true, photo: SAMPLE_PHOTO },
  "photo-large": { filled: true, photoError: "large" },
  "photo-required": { filled: true, photoError: "required" },
  "username-taken": { filled: true, taken: true },
  crop: { filled: true, dialog: "crop" },
  "upload-failed": { filled: true, dialog: "failed" },
};

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

export function ProfileFlow() {
  const asked = useSearchParams().get("view");
  const view = asked ?? "empty";
  // Someone editing an existing profile starts from what they saved.
  const savedKey = useSyncExternalStore(
    noop,
    () => (asked ? "" : JSON.stringify(readProfile())),
    () => "",
  );
  const saved: Partial<Profile> = savedKey ? JSON.parse(savedKey) : {};
  return (
    <ProfileForm
      key={`${view}-${saved.username ?? ""}`}
      initial={views[view] ?? views.empty}
      saved={saved}
    />
  );
}

function ProfileForm({
  initial,
  saved,
}: {
  initial: ViewState;
  saved: Partial<Profile>;
}) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [firstName, setFirstName] = useState(initial.filled ? "Aanya" : (saved.firstName ?? ""));
  const [lastName, setLastName] = useState(initial.filled ? "Kapoor" : (saved.lastName ?? ""));
  const [username, setUsername] = useState(initial.filled ? "aanya" : (saved.username ?? ""));
  const [taken, setTaken] = useState(initial.taken ?? false);
  const [photo, setPhoto] = useState(initial.photo ?? saved.photo ?? "");
  const [photoError, setPhotoError] = useState(initial.photoError ?? null);
  const [dialog, setDialog] = useState<Dialog>(initial.dialog ?? null);
  const [source, setSource] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (initial.dialog !== "crop") return;
    let active = true;
    loadImage(SAMPLE_PHOTO).then((image) => active && setSource(image));
    return () => {
      active = false;
    };
  }, [initial.dialog]);

  // Free the previous local file once it is no longer shown.
  useEffect(() => {
    if (!source?.src.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(source.src);
  }, [source]);

  const complete = Boolean(firstName.trim() && lastName.trim() && username);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setDialog(null);
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      return setPhotoError("type");
    }
    if (file.size > MAX_BYTES) return setPhotoError("large");
    setPhotoError(null);
    const url = URL.createObjectURL(file);
    try {
      setSource(await loadImage(url));
      setDialog("crop");
    } catch {
      URL.revokeObjectURL(url);
      setDialog("failed");
    }
  }

  function changeUsername(value: string) {
    setUsername(cleanUsername(value));
    setTaken(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (isUsernameTaken(username)) return setTaken(true);
    if (!photo) return setPhotoError((error) => error ?? "required");
    saveProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username,
      photo,
    });
    router.push(saved.username ? "/bookings" : "/onboarding/website");
  }

  const pickFile = () => fileInput.current?.click();

  let overlay = null;
  if (dialog === "crop" && source) {
    overlay = (
      <CropDialog
        key={source.src}
        image={source}
        onCancel={() => setDialog(null)}
        onSave={(cropped) => {
          setPhoto(cropped);
          setPhotoError(null);
          setDialog(null);
        }}
      />
    );
  } else if (dialog === "failed") {
    overlay = (
      <UploadFailedDialog onCancel={() => setDialog(null)} onRetry={pickFile} />
    );
  }

  let buttonColor = "";
  if (complete && photoError) buttonColor = "bg-[#8a8a94]! hover:bg-[#7c7c86]!";
  else if (complete && photo) buttonColor = "bg-brand! hover:bg-brand-hover!";

  return (
    <AuthShell
      offset={258}
      backdrop="strong"
      cardClassName="max-w-[440px] rounded-2xl shadow-panel"
      dialog={overlay}
    >
      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg"
        aria-label="Profile photo file"
        className="hidden"
        onChange={handleFile}
      />
      <form
        noValidate
        onSubmit={submit}
        className="flex flex-col items-center gap-6 px-5 py-12 font-body sm:px-10"
      >
        <h1 className="text-center text-[28px] leading-[34px] font-bold text-text-primary">
          Complete your profile
        </h1>
        <p className="text-center text-sm leading-[17px] text-text-secondary">
          This is how fans will see you.
        </p>

        {photo ? (
          <button
            type="button"
            onClick={pickFile}
            className="flex w-[90px] flex-col items-center gap-1.5 text-[13px] leading-4 font-medium text-text-secondary underline hover:text-text-primary"
          >
            <span className="flex size-[90px] items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element -- cropped data URL */}
              <img
                src={photo}
                alt="Your profile photo"
                className="size-[84.7px] rounded-full object-cover"
              />
            </span>
            Replace Photo
          </button>
        ) : (
          <button
            type="button"
            aria-label="Upload profile photo"
            aria-describedby={photoError ? "photo-error" : undefined}
            onClick={pickFile}
            className={`relative flex shrink-0 items-center justify-center rounded-full bg-lofi-image transition-colors hover:bg-[#cfcfcf] ${
              overlay ? "size-[68px]" : "size-[90px]"
            } ${photoError ? "ring-2 ring-[#e5484d] ring-inset" : ""}`}
          >
            <PersonIcon />
            <span className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-text-primary text-sm leading-none font-bold text-white">
              +
            </span>
          </button>
        )}

        {photoError && (
          <p
            id="photo-error"
            role="alert"
            className="flex items-start gap-1.5 text-xs leading-4 text-[#9c2226]"
          >
            <WarningIcon
              size={16}
              className={`shrink-0 ${
                photoError === "required" ? "" : "text-text-primary"
              }`}
              aria-hidden
            />
            {photoErrors[photoError]}
          </p>
        )}

        <div className="flex w-full gap-3">
          <Field label="First Name" id="first-name">
            <TextField
              id="first-name"
              autoComplete="given-name"
              placeholder="First name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
          </Field>
          <Field label="Last Name" id="last-name">
            <TextField
              id="last-name"
              autoComplete="family-name"
              placeholder="Last name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />
          </Field>
        </div>

        <Field label="Username" id="username">
          <TextField
            id="username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Choose a username"
            value={username}
            invalid={taken}
            aria-describedby={taken ? "username-error" : undefined}
            onChange={(event) => changeUsername(event.target.value)}
            onBlur={() => isUsernameTaken(username) && setTaken(true)}
          />
          {taken && (
            <>
              <FieldError id="username-error">
                This username is already taken.
              </FieldError>
              <div className="flex flex-wrap items-start gap-2 text-xs leading-[15px]">
                <span className="text-[#73737a]">Try:</span>
                {suggestUsernames(username, lastName).map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => changeUsername(name)}
                    className="rounded-full bg-[#f2f2f5] px-2.5 py-1 text-[#17171c] hover:bg-[#e5e5ea]"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </>
          )}
        </Field>

        <p className="max-w-full truncate text-xs leading-[15px] text-text-tertiary">
          creators.app/{username || "username"}
        </p>
        <PrimaryButton
          type="submit"
          label="medium"
          disabled={!complete}
          className={buttonColor}
        >
          Continue
        </PrimaryButton>
      </form>
    </AuthShell>
  );
}

function PersonIcon() {
  return (
    <svg
      viewBox="0 0 90 90"
      className="size-full"
      fill="none"
      stroke="#757575"
      strokeWidth="3.8"
      aria-hidden
    >
      <circle cx="45" cy="34.7" r="8.4" />
      <path d="M30.4 62v-1.6a12 12 0 0 1 12-12h5.2a12 12 0 0 1 12 12V62a2.1 2.1 0 0 1-2.1 2.1h-25a2.1 2.1 0 0 1-2.1-2.1Z" />
    </svg>
  );
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[13px] leading-4 font-medium text-text-secondary"
      >
        {label}
      </label>
      <div className="contents">{children}</div>
    </div>
  );
}
