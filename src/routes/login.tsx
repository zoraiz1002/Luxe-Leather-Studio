import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-store";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign In — Leather Point" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const signIn = useAuth((s) => s.signIn);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <SiteLayout>
      <div className="container-x py-20">
        <div className="mx-auto max-w-md">
          <p className="text-center text-xs uppercase tracking-[0.4em] text-gold">Welcome back</p>
          <h1 className="mt-3 text-center font-display text-4xl">Sign In</h1>
          <form
            onSubmit={async (e) => {
              e.preventDefault(); setLoading(true);
              // TODO: replace with supabase.auth.signInWithPassword
              await signIn(email, password);
              navigate({ to: "/account" });
            }}
            className="mt-10 space-y-4 rounded-lg border border-border bg-background p-8"
          >
            <Field label="Email" type="email" value={email} onChange={setEmail} required />
            <Field label="Password" type="password" value={password} onChange={setPassword} required />
            <div className="flex justify-between text-xs">
              <label className="flex items-center gap-2"><input type="checkbox" className="accent-[oklch(0.78_0.14_85)]" /> Remember me</label>
              <Link to="/forgot-password" className="text-muted-foreground hover:text-foreground">Forgot password?</Link>
            </div>
            <Button type="submit" size="lg" disabled={loading} className="w-full bg-ink text-background hover:bg-ink/90">
              {loading ? "Signing in..." : "Sign In"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              New here? <Link to="/register" className="font-medium text-gold hover:underline">Create an account</Link>
            </p>
            <p className="text-center text-[10px] text-muted-foreground">
              Tip: emails starting with "admin" sign in as admin (demo).
            </p>
          </form>
        </div>
      </div>
    </SiteLayout>
  );
}

function Field({ label, type = "text", value, onChange, required }: { label: string; type?: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} required={required}
        className="rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none"
      />
    </label>
  );
}
