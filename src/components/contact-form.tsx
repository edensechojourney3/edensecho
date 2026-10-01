"use client";

import { useState } from "react";
import { CheckIcon, Loader2Icon, SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactMode, isValidEmail, mailtoHref, sendContact } from "@/lib/forms";

const topics = ["Reader mail", "Events & interviews", "Bookstores & libraries", "Rights & permissions"];

type Fields = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (!f.name.trim()) errors.name = "Please tell us your name.";
  if (!isValidEmail(f.email)) errors.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) errors.message = "A few more words, please.";
  return errors;
}

export function ContactForm() {
  const mode = contactMode();
  const [fields, setFields] = useState<Fields>({ name: "", email: "", topic: topics[0], message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

  if (mode === "unavailable") {
    return (
      <div className="flex items-start gap-3 rounded-lg border border-gold/25 bg-gold/5 p-6">
        <SparklesIcon className="mt-1 size-5 shrink-0 text-gold" />
        <div>
          <p className="font-display text-sm tracking-[0.15em] text-gold uppercase">Reader mail opens soon</p>
          <p className="mt-2 font-serif text-lg text-muted-foreground">
            A direct line to the author is on its way. In the meantime, join the reader list below and you&rsquo;ll
            hear the moment it opens.
          </p>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-lg border border-verdant/40 bg-verdant/10 p-6">
        <CheckIcon className="mt-1 size-5 shrink-0 text-verdant" />
        <div>
          <p className="font-display text-sm tracking-[0.15em] text-verdant uppercase">Message received</p>
          <p className="mt-2 font-serif text-lg text-muted-foreground">
            Thank you for writing, {fields.name.split(" ")[0]}. Every letter is read.
          </p>
        </div>
      </div>
    );
  }

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (mode === "mailto") {
      window.location.href = mailtoHref(
        `Eden's Echo: ${fields.topic}`,
        `${fields.message}\n\nFrom ${fields.name} (${fields.email})`
      );
      setStatus("success");
      return;
    }
    setStatus("submitting");
    try {
      await sendContact(fields);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  const fieldError = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`contact-${key}-error`} className="text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            autoComplete="name"
            value={fields.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="h-11 bg-abyss/60 text-base"
          />
          {fieldError("name")}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="h-11 bg-abyss/60 text-base"
          />
          {fieldError("email")}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-topic">Topic</Label>
        <select
          id="contact-topic"
          value={fields.topic}
          onChange={set("topic")}
          className="h-11 rounded-lg border border-input bg-abyss/60 px-3 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={6}
          value={fields.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="bg-abyss/60 text-base"
        />
        {fieldError("message")}
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {submitError}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          disabled={status === "submitting"}
          className="h-11 px-8 font-display tracking-[0.15em] uppercase"
        >
          {status === "submitting" && <Loader2Icon className="animate-spin" />}
          Send message
        </Button>
        {mode === "mailto" && (
          <p className="text-sm text-muted-foreground">Opens your email app with the message ready to send.</p>
        )}
      </div>
    </form>
  );
}
