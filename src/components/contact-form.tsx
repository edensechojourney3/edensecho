"use client";

import { useId, useRef, useState } from "react";
import { CheckIcon, Loader2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { contactFormEnabled, isValidEmail, sendContact } from "@/lib/forms";

const NAME_MAX = 100;
const EMAIL_MAX = 254;
const MESSAGE_MAX = 5000;

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "submitting" | "success" | "error";

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > NAME_MAX) errors.name = `Please use ${NAME_MAX} characters or fewer.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > EMAIL_MAX) errors.email = `Please use ${EMAIL_MAX} characters or fewer.`;
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";

  if (!message) errors.message = "Please enter a message.";
  else if (message.length > MESSAGE_MAX) errors.message = `Please use ${MESSAGE_MAX} characters or fewer.`;

  return errors;
}

function EmailFallback({ intro }: { intro: string }) {
  return (
    <div className="rounded-lg border border-gold/25 bg-gold/5 p-4 sm:p-6">
      <p className="font-serif text-lg text-muted-foreground">{intro}</p>
      <p className="mt-3">
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="break-words font-display tracking-wide text-gold-bright underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          {siteConfig.contactEmail}
        </a>
      </p>
    </div>
  );
}

export function ContactForm() {
  const formId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [fields, setFields] = useState<Fields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  if (!contactFormEnabled()) {
    return (
      <EmailFallback intro="The contact form is not available yet. Please write to us at:" />
    );
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex items-start gap-3 rounded-lg border border-verdant/40 bg-verdant/10 p-4 sm:p-6">
        <CheckIcon className="mt-1 size-5 shrink-0 text-verdant" />
        <div>
          <p className="font-display text-sm tracking-[0.15em] text-verdant uppercase">Message sent</p>
          <p className="mt-2 font-serif text-lg text-muted-foreground">
            Thank you for writing. Your message has been delivered.
          </p>
        </div>
      </div>
    );
  }

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((current) => ({ ...current, [key]: e.target.value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
    if (status === "error") {
      setStatus("idle");
      setSubmitError("");
    }
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      const firstInvalid = (["name", "email", "message"] as const).find((key) => found[key]);
      if (firstInvalid === "name") nameRef.current?.focus();
      if (firstInvalid === "email") emailRef.current?.focus();
      if (firstInvalid === "message") messageRef.current?.focus();
      return;
    }

    if (botcheck) return;

    setStatus("submitting");
    setSubmitError("");
    try {
      await sendContact({
        name: fields.name.trim(),
        email: fields.email.trim(),
        message: fields.message.trim(),
        botcheck,
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setSubmitError(err instanceof Error ? err.message : "The message could not be sent. Please try again.");
    }
  }

  const fieldError = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`${formId}-${key}-error`} className="text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5" aria-describedby={`${formId}-status`}>
      <p className="font-serif text-base text-muted-foreground">
        Or write directly to{" "}
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="inline-block max-w-full break-words text-gold-bright underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          {siteConfig.contactEmail}
        </a>
        .
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor={`${formId}-name`}>
            Name <span className="text-gold">*</span>
          </Label>
          <Input
            ref={nameRef}
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={NAME_MAX}
            value={fields.name}
            onChange={set("name")}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            className="h-11 bg-abyss/60 text-base"
          />
          {fieldError("name")}
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <Label htmlFor={`${formId}-email`}>
            Email <span className="text-gold">*</span>
          </Label>
          <Input
            ref={emailRef}
            id={`${formId}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={EMAIL_MAX}
            value={fields.email}
            onChange={set("email")}
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${formId}-email-error` : undefined}
            className="h-11 bg-abyss/60 text-base"
          />
          {fieldError("email")}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <Label htmlFor={`${formId}-message`}>
          Message <span className="text-gold">*</span>
        </Label>
        <Textarea
          ref={messageRef}
          id={`${formId}-message`}
          name="message"
          rows={6}
          required
          maxLength={MESSAGE_MAX}
          value={fields.message}
          onChange={set("message")}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
          className="min-h-32 bg-abyss/60 text-base"
        />
        {fieldError("message")}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-botcheck`}>Leave this field empty</label>
        <input
          id={`${formId}-botcheck`}
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
          style={{ display: "none" }}
        />
      </div>

      <div id={`${formId}-status`} aria-live="polite" className="min-h-5">
        {status === "submitting" && (
          <p role="status" className="text-sm text-muted-foreground">
            Sending your message…
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {submitError} You can also write to{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="break-words underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        )}
      </div>

      <div>
        <Button
          type="submit"
          disabled={status === "submitting"}
          className="h-11 w-full px-8 font-display tracking-[0.15em] uppercase sm:w-auto"
        >
          {status === "submitting" && <Loader2Icon className="animate-spin" />}
          {status === "submitting" ? "Sending" : "Send"}
        </Button>
      </div>
    </form>
  );
}
