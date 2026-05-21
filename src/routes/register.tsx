import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-store";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create Account — Leather Point" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const signUp = useAuth((s) => s.signUp);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <SiteLayout>
      <div className="container-x py-20">
        <div className="mx-auto max-w-md">
          <p className="text-center text-xs uppercase tracking-[0.4em] text-gold">Join us</p>
          <h1 className="mt-3 text-center font-display text-4xl">Create Account</h1>
          <form
            onSubmit={async (e) => {
              e.preventDefault(); setLoading(true);
              // TODO: replace with supabase.auth.signUp
              await signUp(email, password, name);
              navigate({ to: "/account" });
            }}
            className="mt-10 space-y-4 rounded-lg border border-border bg-background p-8"
          >
            <Field label="Full name" value={name} onChange={setName} required />
            <Field label="Email" type="email" value={email} onChange={setEmail} required />
            <Field label="Password" type="password" value={password} onChange={setPassword} required />
            <Button type="submit" size="lg" disabled={loading} className="w-full bg-ink text-background hover:bg-ink/90">
              {loading ? "Creating..." : "Create Account"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Already a member? <Link to="/login" className="font-medium text-gold hover:underline">Sign in</Link>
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
        className="rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none" />
    </label>
  );
}
