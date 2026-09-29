import { siteConfig } from "@/config/site";

export type FormMode = "endpoint" | "mailto" | "unavailable";

export function newsletterMode(): FormMode {
  if (siteConfig.forms.newsletter.endpoint) return "endpoint";
  if (siteConfig.contactEmail) return "mailto";
  return "unavailable";
}

export function contactMode(): FormMode {
  if (siteConfig.forms.contactEndpoint) return "endpoint";
  if (siteConfig.contactEmail) return "mailto";
  return "unavailable";
}

export function mailtoHref(subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${siteConfig.contactEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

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

export async function sendContact(data: { name: string; email: string; topic: string; message: string }) {
  await postFormspree(siteConfig.forms.contactEndpoint, { ...data, _subject: `Eden's Echo: ${data.topic}` });
}
