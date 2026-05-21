import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, ChevronDown } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { FAQS } from "@/data/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Leather Point" },
      { name: "description", content: "Talk to our atelier team. We're here to help." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="container-x text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Get in Touch</p>
          <h1 className="mt-3 font-display text-5xl md:text-6xl">We'd love to hear from you</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Questions about a product, an order, or a custom commission? Our atelier team
            replies within one business day.
          </p>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_400px]">
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="space-y-5 rounded-lg border border-border bg-background p-6 md:p-10"
        >
          <h2 className="font-display text-2xl">Send a message</h2>
          {sent && (
            <div className="rounded-md border border-gold/30 bg-gold-soft px-4 py-3 text-sm">
              Thanks — we'll be in touch within 24 hours.
            </div>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Name" name="name" required />
            <FormField label="Email" name="email" type="email" required />
          </div>
          <FormField label="Subject" name="subject" required />
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Message</span>
            <textarea
              name="message" rows={6} required
              className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none"
            />
          </label>
          <Button type="submit" size="lg" className="bg-ink text-background hover:bg-ink/90">
            Send message
          </Button>
        </form>

        <aside className="space-y-6">
          <InfoCard icon={MapPin} title="Store" lines={["Bahnhofstraße 36", "35037 Marburg, Germany"]} />
          <InfoCard icon={Phone} title="Phone" lines={["+49 152 16164830"]} />
          <InfoCard icon={Mail} title="Email" lines={["leatherpoint@gmail.com"]} />
          <InfoCard icon={Clock} title="Hours" lines={["Mon–Fri · 9:00–19:00 CET", "Sat · 10:00–16:00 CET"]} />
          <div className="rounded-lg border border-border bg-secondary/40 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Follow us</p>
            <div className="mt-3 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="rounded-full border border-border p-2 transition hover:border-gold hover:text-gold">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Map placeholder */}
      <section className="container-x pb-16">
        <div className="aspect-[21/9] overflow-hidden rounded-lg border border-border bg-gradient-to-br from-secondary via-muted to-secondary">
          <div className="flex h-full w-full items-center justify-center">
            <div className="text-center">
              <MapPin className="mx-auto h-10 w-10 text-gold" />
              <p className="mt-3 font-display text-2xl">Visit our Store</p>
              <p className="mt-1 text-sm text-muted-foreground">Embedded map · Bahnhofstraße 36, 35037 Marburg</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-secondary/40 py-20">
        <div className="container-x max-w-3xl">
          <p className="text-center text-xs uppercase tracking-[0.4em] text-gold">FAQ</p>
          <h2 className="mt-3 text-center font-display text-4xl">Common questions</h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {FAQS.map((f, i) => <FAQ key={i} q={f.q} a={f.a} />)}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Still have a question? <a href="mailto:leatherpoint@gmail.com" className="font-medium text-gold underline-offset-4 hover:underline">Email our support team</a>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}

function FormField({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <input name={name} type={type} required={required}
        className="rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none"
      />
    </label>
  );
}

function InfoCard({ icon: Icon, title, lines }: { icon: typeof MapPin; title: string; lines: string[] }) {
  return (
    <div className="flex gap-4 rounded-lg border border-border p-5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider">{title}</p>
        {lines.map((l) => <p key={l} className="mt-0.5 text-sm text-muted-foreground">{l}</p>)}
      </div>
    </div>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button onClick={() => setOpen(!open)} className="block w-full py-5 text-left">
      <div className="flex items-center justify-between gap-4">
        <span className="font-medium">{q}</span>
        <ChevronDown className={cn("h-5 w-5 shrink-0 transition", open && "rotate-180")} />
      </div>
      {open && <p className="mt-3 text-sm text-muted-foreground">{a}</p>}
    </button>
  );
}
