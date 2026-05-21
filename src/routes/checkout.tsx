import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CreditCard, Building2, Lock, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useCart, cartSubtotal } from "@/lib/cart-store";
import { fmt } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Leather Point" }] }),
  component: CheckoutPage,
});

type PayMethod = "paypal" | "bank";

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, clear } = useCart();
  const subtotal = cartSubtotal(items);
  const shipping = subtotal === 0 ? 0 : 6.9;
  const tax = +(subtotal * 0.19).toFixed(2);
  const total = subtotal + shipping + tax;

  const [method, setMethod] = useState<PayMethod>("paypal");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // TODO: send order to Supabase `orders` table + create row in `order_items`.
    // For PayPal: invoke PayPal JS SDK with `total`. For bank: create pending order with reference.
    const orderNumber = "MC-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    await new Promise((r) => setTimeout(r, 800));
    clear();
    navigate({ to: "/order-confirmation", search: { order: orderNumber, method } });
  };

  if (items.length === 0) {
    return (
      <SiteLayout>
        <div className="container-x py-32 text-center">
          <h1 className="font-display text-4xl">Your cart is empty</h1>
          <Button asChild className="mt-8 bg-ink text-background hover:bg-ink/90">
            <Link to="/shop">Continue shopping</Link>
          </Button>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="container-x py-12">
        <div className="mb-10 flex items-center gap-3 text-sm text-muted-foreground">
          <Lock className="h-4 w-4 text-gold" /> Secure encrypted checkout
        </div>
        <h1 className="font-display text-4xl md:text-5xl">Checkout</h1>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-12 lg:grid-cols-[1fr_420px]">
          <div className="space-y-10">
            <Section title="Contact">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" required />
              </div>
            </Section>

            <Section title="Shipping address">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Address line 1" name="addr1" required className="md:col-span-2" />
                <Field label="Address line 2 (optional)" name="addr2" className="md:col-span-2" />
                <Field label="City" name="city" required />
                <Field label="State / Province" name="state" required />
                <Field label="Postal code" name="zip" required />
                <Field label="Country" name="country" required defaultValue="United States" />
              </div>
              <label className="mt-4 flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="accent-[oklch(0.78_0.14_85)]" />
                Billing address same as shipping
              </label>
            </Section>

            <Section title="Order notes (optional)">
              <textarea
                name="notes"
                rows={3}
                placeholder="Anything we should know?"
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              />
            </Section>

            <Section title="Payment method">
              <div className="grid gap-3 sm:grid-cols-2">
                <PaymentOption
                  active={method === "paypal"}
                  onClick={() => setMethod("paypal")}
                  icon={CreditCard}
                  title="PayPal"
                  subtitle="Cards, PayPal balance, Apple/Google Pay"
                />
                <PaymentOption
                  active={method === "bank"}
                  onClick={() => setMethod("bank")}
                  icon={Building2}
                  title="Bank Transfer"
                  subtitle="Pay by direct bank deposit"
                />
              </div>

              {/* PayPal pane */}
              {method === "paypal" && (
                <div className="mt-6 rounded-lg border border-border bg-secondary/40 p-6 text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Integration-ready</p>
                  <p className="mt-2 text-sm">Clicking "Complete order" will open the PayPal flow.</p>
                  <div
                    id="paypal-button-container"
                    className="mx-auto mt-5 flex h-12 w-full max-w-xs items-center justify-center rounded-md bg-[#FFC439] font-semibold text-[#003087]"
                  >
                    PayPal Button Placeholder
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {/* TODO: replace with `<PayPalButtons />` from @paypal/react-paypal-js */}
                    PayPal SDK will mount here.
                  </p>
                </div>
              )}

              {/* Bank pane */}
              {method === "bank" && (
                <div className="mt-6 rounded-lg border border-border bg-secondary/40 p-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Bank transfer details</p>
                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <BankRow label="Bank" value="Leather Point Bank" />
                    <BankRow label="Account name" value="Leather Point GmbH" />
                    <BankRow label="IBAN" value="DE00 0000 0000 0000 0000 00" />
                    <BankRow label="SWIFT / BIC" value="LPMARBURG" />
                  </dl>
                  <p className="mt-4 rounded-md border border-gold/30 bg-gold-soft px-4 py-3 text-xs">
                    <strong>Important:</strong> Use your order reference (shown on the next screen)
                    as the transfer note. We'll ship within 24 hours of receiving payment.
                  </p>
                </div>
              )}
            </Section>
          </div>

          {/* Summary */}
          <aside className="h-fit space-y-4 rounded-lg border border-border bg-secondary/40 p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-xl">Order Summary</h2>
            <ul className="divide-y divide-border">
              {items.map((it) => (
                <li key={it.productId} className="flex gap-3 py-3">
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded bg-muted">
                    <img src={it.image} alt="" className="h-full w-full object-cover" />
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground text-[10px] text-background">
                      {it.quantity}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col text-xs">
                    <p className="font-medium">{it.name}</p>
                    {(it.color || it.size) && <p className="text-muted-foreground">{[it.color, it.size].filter(Boolean).join(" · ")}</p>}
                    <p className="mt-auto font-medium">{fmt(it.price * it.quantity)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{fmt(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Shipping (Germany)</dt><dd>{shipping === 0 ? "—" : fmt(shipping)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">VAT (19%)</dt><dd>{fmt(tax)}</dd></div>
              <div className="flex justify-between border-t border-border pt-3"><dt>Total</dt><dd className="font-display text-xl">{fmt(total)}</dd></div>
            </dl>
            <Button type="submit" size="lg" disabled={submitting} className="w-full bg-gold text-gold-foreground hover:bg-gold/90">
              {submitting ? "Placing order..." : "Complete order"}
            </Button>
            <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" /> 256-bit SSL encryption
            </p>
          </aside>
        </form>
      </div>
    </SiteLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 font-display text-2xl">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, name, type = "text", required, defaultValue, className }: {
  label: string; name: string; type?: string; required?: boolean; defaultValue?: string; className?: string;
}) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        name={name} type={type} required={required} defaultValue={defaultValue}
        className="rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none"
      />
    </label>
  );
}

function PaymentOption({ active, onClick, icon: Icon, title, subtitle }: {
  active: boolean; onClick: () => void; icon: typeof CreditCard; title: string; subtitle: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-start gap-3 rounded-lg border p-4 text-left transition",
        active ? "border-foreground bg-background ring-2 ring-gold" : "border-border hover:border-foreground"
      )}
    >
      <Icon className="mt-0.5 h-5 w-5 text-gold" />
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </button>
  );
}

function BankRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm">{value}</dd>
    </div>
  );
}
