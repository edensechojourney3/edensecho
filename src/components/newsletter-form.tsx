"use client";

import { useId, useState } from "react";
import { CheckIcon, Loader2Icon, MailIcon, SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isValidEmail, mailtoHref, newsletterMode, subscribe } from "@/lib/forms";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

export function NewsletterForm({
  interest,
  interestLabel,
  className,
  submitLabel = "Join the list",
}: {
  /** Tag sent with the sign-up, e.g. a book slug for "notify me". */
  interest?: string;
  interestLabel?: string;
  className?: string;
  submitLabel?: string;
}) {
  const id = useId();
  const mode = newsletterMode();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  if (mode === "unavailable") {
    return (
      <div className={cn("flex items-start gap-3 rounded-lg border border-gold/25 bg-gold/5 p-4", className)}>
        <SparklesIcon className="mt-0.5 size-5 shrink-0 text-gold" />
        <div>
          <p className="font-display text-sm tracking-[0.15em] text-gold uppercase">Sign-ups open soon</p>
          <p className="mt-1 font-serif text-base text-muted-foreground">
            The reader list is being prepared. Check back here for release news
            {interestLabel ? ` about ${interestLabel}` : ""}.
          </p>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className={cn("flex items-start gap-3 rounded-lg border border-verdant/40 bg-verdant/10 p-4", className)}
      >
        <CheckIcon className="mt-0.5 size-5 shrink-0 text-verdant" />
        <div>
          <p className="font-display text-sm tracking-[0.15em] text-verdant uppercase">You&rsquo;re on the list</p>
          <p className="mt-1 font-serif text-base text-muted-foreground">
            {interestLabel
              ? `We'll write the moment ${interestLabel} is available.`
              : "Release news and the occasional dispatch from the Reclaimed Territories. Nothing more."}
          </p>
        </div>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }
    if (mode === "mailto") {
      window.location.href = mailtoHref(
        interestLabel ? `Notify me: ${interestLabel}` : "Eden's Echo reader list",
        `Please add ${email} to the Eden's Echo reader list${interestLabel ? ` and notify me when ${interestLabel} is available` : ""}.`
      );
      setStatus("success");
      return;
    }
    setStatus("submitting");
    setError("");
    try {
      await subscribe(email.trim(), interest);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <MailIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gold-dim" />
          <Input
            id={`${id}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? `${id}-error` : undefined}
            className="h-11 bg-abyss/60 pl-9 text-base"
          />
        </div>
        <Button
          type="submit"
          disabled={status === "submitting"}
          className="h-11 px-6 font-display tracking-[0.15em] uppercase"
        >
          {status === "submitting" && <Loader2Icon className="animate-spin" />}
          {submitLabel}
        </Button>
      </div>
      {status === "error" && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {mode === "mailto" && (
        <p className="text-xs text-muted-foreground">Opens your email app to send the request.</p>
      )}
    </form>
  );
}
