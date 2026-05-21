import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Forgot Password — Leather Point" }] }),
  component: ForgotPage,
});

function ForgotPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <div className="container-x py-20">
        <div className="mx-auto max-w-md">
          <h1 className="text-center font-display text-4xl">Reset your password</h1>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            We'll email you a secure link to reset your password.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // TODO: supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/reset-password" })
              setSent(true);
            }}
            className="mt-10 space-y-4 rounded-lg border border-border bg-background p-8"
          >
            {sent && <div className="rounded-md border border-gold/30 bg-gold-soft px-4 py-3 text-sm">Check your email for a reset link.</div>}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</span>
              <input type="email" required className="rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none" />
            </label>
            <Button type="submit" size="lg" className="w-full bg-ink text-background hover:bg-ink/90">Send reset link</Button>
            <Link to="/login" className="block text-center text-sm text-muted-foreground hover:text-foreground">← Back to sign in</Link>
          </form>
        </div>
      </div>
    </SiteLayout>
  );
}
