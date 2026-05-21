import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Set New Password — Leather Point" }] }),
  component: ResetPage,
});

function ResetPage() {
  const [done, setDone] = useState(false);
  return (
    <SiteLayout>
      <div className="container-x py-20">
        <div className="mx-auto max-w-md">
          <h1 className="text-center font-display text-4xl">Set a new password</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // TODO: supabase.auth.updateUser({ password })
              setDone(true);
            }}
            className="mt-10 space-y-4 rounded-lg border border-border bg-background p-8"
          >
            {done && <div className="rounded-md border border-gold/30 bg-gold-soft px-4 py-3 text-sm">Password updated. <Link to="/login" className="font-medium underline">Sign in</Link>.</div>}
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">New password</span>
              <input type="password" required className="rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none" />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Confirm password</span>
              <input type="password" required className="rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none" />
            </label>
            <Button type="submit" size="lg" className="w-full bg-ink text-background hover:bg-ink/90">Update password</Button>
          </form>
        </div>
      </div>
    </SiteLayout>
  );
}
