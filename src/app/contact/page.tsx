import { SectionHeading, CornerFrame } from "@/components/ornaments";
import { ContactForm } from "@/components/contact-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact & Newsletter",
  description:
    "Write to Edner Emmanuel about Eden's Echo (reader mail, events, bookstores and libraries), or join the reader list for release news.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
      <SectionHeading as="h1" eyebrow="Write to the author" title="Contact & Newsletter">
        Reader mail, events, bookstore and library enquiries, or simply a note about who you think should have opened
        the door.
      </SectionHeading>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="contact-heading" className="relative rounded-xl border border-gold/20 bg-card p-6 md:p-10">
          <CornerFrame />
          <h2 id="contact-heading" className="mb-6 font-display text-2xl tracking-wide text-gold-bright">
            Send a message
          </h2>
          <ContactForm />
        </section>

        <aside aria-labelledby="newsletter-heading" className="flex flex-col gap-5 rounded-xl border border-border bg-abyss/60 p-6 md:p-8">
          <p className="eyebrow">The reader list</p>
          <h2 id="newsletter-heading" className="font-display text-2xl tracking-wide text-gold-bright">
            Release news, first
          </h2>
          <p className="font-serif text-lg text-muted-foreground">
            Be the first to know when each book and format goes on sale, when signed copies open, and when new
            writing from the world of Eden&rsquo;s Echo appears. One email when it matters.
          </p>
          <NewsletterForm />
          <p className="text-xs text-muted-foreground">Unsubscribe any time. Your address is never shared.</p>
        </aside>
      </div>
    </div>
  );
}
