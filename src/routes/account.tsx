import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { User, Package, MapPin, Heart, Star, Settings, LogOut } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { useAuth, fmt } from "@/lib/auth-store";
import { useWishlist } from "@/lib/cart-store";
import { getProducts } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "My Account — Leather Point" }] }),
  component: AccountPage,
});

type Tab = "profile" | "orders" | "addresses" | "wishlist" | "reviews" | "settings";

const MOCK_ORDERS = [
  { id: "MC-A19K22", date: "2025-05-10", total: 879, status: "Delivered", items: 2 },
  { id: "MC-B22L45", date: "2025-04-22", total: 159, status: "Shipped", items: 1 },
  { id: "MC-C03M88", date: "2025-03-14", total: 489, status: "Delivered", items: 1 },
];

function AccountPage() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const wish = useWishlist();
  const [tab, setTab] = useState<Tab>("profile");

  if (!user) {
    return (
      <SiteLayout>
        <div className="container-x py-24 text-center">
          <h1 className="font-display text-4xl">Sign in to your account</h1>
          <p className="mt-3 text-muted-foreground">Track orders, save your wishlist, and more.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button asChild className="bg-ink text-background hover:bg-ink/90"><Link to="/login">Sign in</Link></Button>
            <Button asChild variant="outline"><Link to="/register">Create account</Link></Button>
          </div>
        </div>
      </SiteLayout>
    );
  }

  const wishProducts = getProducts().filter((p) => wish.ids.includes(p.id));
  const NAV: { id: Tab; label: string; icon: typeof User }[] = [
    { id: "profile", label: "Profile", icon: User },
    { id: "orders", label: "Orders", icon: Package },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "reviews", label: "Reviews", icon: Star },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <SiteLayout>
      <div className="container-x py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold">My Account</p>
            <h1 className="mt-2 font-display text-4xl">Welcome, {user.name}</h1>
          </div>
          {user.role === "admin" && (
            <Button asChild variant="outline"><Link to="/admin">Open Admin →</Link></Button>
          )}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="space-y-1">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => setTab(n.id)}
                className={cn("flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm transition",
                  tab === n.id ? "bg-ink text-background" : "text-muted-foreground hover:bg-secondary hover:text-foreground")}>
                <n.icon className="h-4 w-4" /> {n.label}
              </button>
            ))}
            <button onClick={() => { signOut(); navigate({ to: "/" }); }}
              className="mt-4 flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </aside>

          <section className="min-h-[50vh] rounded-lg border border-border bg-background p-6 md:p-8">
            {tab === "profile" && (
              <div>
                <h2 className="font-display text-2xl">Profile</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <Field label="Name" defaultValue={user.name} />
                  <Field label="Email" defaultValue={user.email} />
                  <Field label="Phone" defaultValue="" />
                  <Field label="Date of birth" type="date" />
                </div>
                <Button className="mt-6 bg-ink text-background hover:bg-ink/90">Save changes</Button>
              </div>
            )}
            {tab === "orders" && (
              <div>
                <h2 className="font-display text-2xl">Order history</h2>
                <table className="mt-6 w-full text-sm">
                  <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <tr><th className="py-3">Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {MOCK_ORDERS.map((o) => (
                      <tr key={o.id}>
                        <td className="py-4 font-mono">{o.id}</td>
                        <td>{o.date}</td>
                        <td>{o.items}</td>
                        <td>{fmt(o.total)}</td>
                        <td><span className="rounded-full bg-gold-soft px-3 py-1 text-xs">{o.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {tab === "addresses" && (
              <div>
                <h2 className="font-display text-2xl">Saved addresses</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {["Home", "Work"].map((label) => (
                    <div key={label} className="rounded-md border border-border p-5">
                      <p className="text-xs uppercase tracking-wider text-gold">{label}</p>
                      <p className="mt-2 text-sm">{user.name}</p>
                      <p className="text-sm text-muted-foreground">123 Madison Ave<br />New York, NY 10016<br />United States</p>
                      <div className="mt-4 flex gap-2"><Button size="sm" variant="outline">Edit</Button><Button size="sm" variant="ghost">Delete</Button></div>
                    </div>
                  ))}
                </div>
                <Button className="mt-6 bg-ink text-background hover:bg-ink/90">Add new address</Button>
              </div>
            )}
            {tab === "wishlist" && (
              <div>
                <h2 className="font-display text-2xl">Wishlist</h2>
                {wishProducts.length === 0 ? (
                  <p className="mt-6 text-sm text-muted-foreground">No items yet. <Link to="/shop" className="text-gold underline">Browse the collection →</Link></p>
                ) : (
                  <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3">
                    {wishProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                  </div>
                )}
              </div>
            )}
            {tab === "reviews" && (
              <div>
                <h2 className="font-display text-2xl">Your reviews</h2>
                <p className="mt-6 text-sm text-muted-foreground">You haven't written a review yet. Reviews from purchased products will appear here.</p>
              </div>
            )}
            {tab === "settings" && (
              <div>
                <h2 className="font-display text-2xl">Settings</h2>
                <div className="mt-6 space-y-4">
                  <Toggle label="Email me about new arrivals" defaultChecked />
                  <Toggle label="SMS shipping updates" />
                  <Toggle label="Marketing communications" defaultChecked />
                </div>
                <div className="mt-8 border-t border-border pt-6">
                  <p className="text-sm font-semibold">Danger zone</p>
                  <Button variant="outline" className="mt-3 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">Delete account</Button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </SiteLayout>
  );
}

function Field({ label, defaultValue, type = "text" }: { label: string; defaultValue?: string; type?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      <input type={type} defaultValue={defaultValue} className="rounded-md border border-border bg-background px-3 py-2.5 text-sm focus:border-foreground focus:outline-none" />
    </label>
  );
}

function Toggle({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-md border border-border p-4">
      <span className="text-sm">{label}</span>
      <input type="checkbox" defaultChecked={defaultChecked} className="h-5 w-9 accent-[oklch(0.78_0.14_85)]" />
    </label>
  );
}
