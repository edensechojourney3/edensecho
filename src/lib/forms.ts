import { siteConfig } from "@/config/site";

export type FormMode = "endpoint" | "mailto" | "unavailable";

export function newsletterMode(): FormMode {
  if (siteConfig.forms.newsletter.endpoint) return "endpoint";
  return "unavailable";
}

export function contactFormEnabled(): boolean {
  return Boolean(siteConfig.forms.web3formsAccessKey.trim());
}

export function mailtoHref(subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${siteConfig.contactEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

async function postFormspree(endpoint: string, data: Record<string, string>) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const payload = await res.json().catch(() => null);
    throw new Error(payload?.errors?.[0]?.message ?? "The message could not be sent. Please try again.");
  }
}

function web3formsErrorMessage(payload: unknown): string {
  if (payload && typeof payload === "object") {
    const record = payload as { message?: unknown; body?: { message?: unknown } };
    if (typeof record.message === "string" && record.message.trim()) return record.message;
    if (typeof record.body?.message === "string" && record.body.message.trim()) return record.body.message;
  }
  return "The message could not be sent. Please try again.";
}

export async function subscribe(email: string, interest?: string) {
  const { provider, endpoint } = siteConfig.forms.newsletter;
  if (provider === "buttondown") {
    const body = new FormData();
    body.set("email", email);
    if (interest) body.set("tag", interest);
    // Buttondown's embed endpoint does not send CORS headers; an opaque
    // response means the request was delivered.
    await fetch(endpoint, { method: "POST", body, mode: "no-cors" });
    return;
  }
  await postFormspree(endpoint, { email, ...(interest ? { interest } : {}), _subject: "Eden's Echo newsletter sign-up" });
}

export async function sendContact(data: {
  name: string;
  email: string;
  message: string;
  hCaptchaResponse: string;
}) {
  const accessKey = siteConfig.forms.web3formsAccessKey.trim();
  if (!accessKey) {
    throw new Error("The contact form is not available. Please write to us by email.");
  }

  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      name: data.name,
      email: data.email,
      message: data.message,
      subject: "Message from the Eden's Echo website",
      from_name: "Eden's Echo website",
      replyto: data.email,
      "h-captcha-response": data.hCaptchaResponse,
    }),
  });

  const payload = await res.json().catch(() => null);
  if (!payload || typeof payload !== "object" || (payload as { success?: unknown }).success !== true) {
    throw new Error(web3formsErrorMessage(payload));
  }
}
