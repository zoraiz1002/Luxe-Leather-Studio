import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Package, Mail } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";

interface Search { order?: string; method?: string }

export const Route = createFileRoute("/order-confirmation")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    order: (s.order as string) ?? "MC-XXXXXX",
    method: (s.method as string) ?? "paypal",
  }),
  head: () => ({ meta: [{ title: "Order Confirmed — Leather Point" }] }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { order, method } = Route.useSearch();
  return (
    <SiteLayout>
      <div className="container-x py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold-soft">
            <CheckCircle2 className="h-10 w-10 text-gold" />
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.4em] text-gold">Thank you</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">Your order is confirmed</h1>
          <p className="mt-4 text-muted-foreground">
            We've sent a receipt to your email. You can track your order in your account.
          </p>

          <div className="mt-10 rounded-lg border border-border bg-secondary/40 p-6 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Order number</span>
              <span className="font-mono font-semibold">{order}</span>
            </div>
            <div className="mt-3 flex justify-between text-sm">
              <span className="text-muted-foreground">Payment method</span>
              <span className="capitalize">{method === "bank" ? "Bank Transfer" : "PayPal"}</span>
            </div>
            {method === "bank" && (
              <p className="mt-5 rounded-md border border-gold/30 bg-gold-soft px-4 py-3 text-xs">
                Please use order reference <strong className="font-mono">{order}</strong> when
                making your bank transfer. We'll dispatch within 24h of receiving payment.
              </p>
            )}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Mail, title: "Email confirmation", desc: "Sent to your inbox" },
              { icon: Package, title: "Carefully packed", desc: "Dispatched within 24h" },
              { icon: CheckCircle2, title: "Tracking provided", desc: "Updates by email" },
            ].map((s) => (
              <div key={s.title} className="rounded-md border border-border p-4 text-center">
                <s.icon className="mx-auto h-5 w-5 text-gold" />
                <p className="mt-2 text-sm font-semibold">{s.title}</p>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild className="bg-ink text-background hover:bg-ink/90">
              <Link to="/shop">Continue shopping</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/account">View my orders</Link>
            </Button>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
