import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard, Package, ShoppingCart, Users, MessageSquare, Tag,
  FileText, Settings, AlertTriangle, TrendingUp, DollarSign, ShoppingBag, Edit, Trash2, Plus, Image,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth, fmt } from "@/lib/auth-store";
import { getProducts, CATEGORIES } from "@/data/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Dashboard — Leather Point" }] }),
  component: AdminPage,
});

type Tab = "overview" | "products" | "inventory" | "orders" | "customers" | "reviews" | "coupons" | "content" | "settings";

function AdminPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>("overview");
  const products = getProducts();

  // Role-based gate (UI placeholder — backed by Supabase user_roles table later)
  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-secondary/40 px-4">
        <div className="w-full max-w-md rounded-lg border border-border bg-background p-8 text-center shadow-sm">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Restricted</p>
          <h1 className="mt-3 font-display text-3xl">Admin access required</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Sign in with an admin account to continue.
            <br />
            <span className="text-xs">(Demo: use any email starting with <code className="font-mono">admin</code>)</span>
          </p>
          <Button asChild className="mt-6 bg-ink text-background hover:bg-ink/90"><Link to="/login">Sign in</Link></Button>
        </div>
      </div>
    );
  }

  const NAV: { id: Tab; label: string; icon: typeof Package }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "inventory", label: "Inventory", icon: ShoppingBag },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "customers", label: "Customers", icon: Users },
    { id: "reviews", label: "Reviews", icon: MessageSquare },
    { id: "coupons", label: "Coupons", icon: Tag },
    { id: "content", label: "Content", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-border bg-ink text-background lg:block">
        <div className="border-b border-background/10 p-6">
          <Link to="/" className="font-display text-2xl">Leather<span className="text-gold"> Point</span></Link>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-background/50">Admin</p>
        </div>
        <nav className="space-y-1 p-3">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => setTab(n.id)}
              className={cn("flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm transition",
                tab === n.id ? "bg-gold text-gold-foreground" : "text-background/70 hover:bg-background/10 hover:text-background")}>
              <n.icon className="h-4 w-4" /> {n.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-6 left-3 right-3">
          <Link to="/" className="block rounded-md px-3 py-2 text-xs text-background/60 hover:bg-background/10 hover:text-background">← Back to store</Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <header className="flex items-center justify-between border-b border-border bg-background px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Dashboard</p>
            <h1 className="font-display text-2xl capitalize">{tab}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right md:block">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground">Administrator</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-sm font-semibold text-gold-foreground">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-6 md:p-8">
          {/* Mobile tab nav */}
          <div className="mb-6 flex gap-2 overflow-x-auto lg:hidden">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => setTab(n.id)}
                className={cn("shrink-0 rounded-full border px-4 py-2 text-xs", tab === n.id ? "border-foreground bg-foreground text-background" : "border-border")}>
                {n.label}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={DollarSign} label="Revenue (30d)" value="€48,920" delta="+12.4%" />
                <StatCard icon={ShoppingCart} label="Orders" value="312" delta="+8.1%" />
                <StatCard icon={Users} label="Customers" value="1,820" delta="+5.2%" />
                <StatCard icon={Package} label="Products" value={String(products.length)} delta="" />
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-lg border border-border bg-background p-6 lg:col-span-2">
                  <div className="flex items-center justify-between"><h3 className="font-display text-xl">Recent orders</h3><Button variant="ghost" size="sm">View all</Button></div>
                  <table className="mt-4 w-full text-sm">
                    <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="py-2">Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
                    <tbody className="divide-y divide-border">
                      {[
                        { id: "MC-A19K22", c: "Amelia R.", t: 879, s: "Paid" },
                        { id: "MC-B22L45", c: "Daniel K.", t: 159, s: "Pending" },
                        { id: "MC-C03M88", c: "Priya S.", t: 489, s: "Shipped" },
                        { id: "MC-D44N01", c: "Marco T.", t: 1199, s: "Paid" },
                      ].map((o) => (
                        <tr key={o.id}><td className="py-3 font-mono text-xs">{o.id}</td><td>{o.c}</td><td>{fmt(o.t)}</td><td><Badge>{o.s}</Badge></td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="rounded-lg border border-border bg-background p-6">
                  <div className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-gold" /><h3 className="font-display text-xl">Low stock</h3></div>
                  <ul className="mt-4 space-y-3">
                    {products.filter((p) => p.stock <= 6).map((p) => (
                      <li key={p.id} className="flex items-center justify-between text-sm">
                        <span>{p.name}</span>
                        <span className="rounded-full bg-destructive/10 px-2 py-1 text-xs text-destructive">{p.stock} left</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {(tab === "products" || tab === "inventory") && (
            <div className="rounded-lg border border-border bg-background">
              <div className="flex items-center justify-between border-b border-border p-4">
                <h3 className="font-display text-xl">{tab === "products" ? "Products" : "Inventory"}</h3>
                <Button className="bg-ink text-background hover:bg-ink/90"><Plus className="mr-2 h-4 w-4" />Add product</Button>
              </div>
              <table className="w-full text-sm">
                <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr><th className="p-4">Product</th><th>SKU</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td className="flex items-center gap-3 p-4">
                        <img src={p.images[0]} alt="" className="h-10 w-10 rounded object-cover" />
                        <span className="font-medium">{p.name}</span>
                      </td>
                      <td className="font-mono text-xs">{p.sku}</td>
                      <td className="capitalize">{p.category.replace("-", " ")}</td>
                      <td>{fmt(p.discountPrice ?? p.price)}</td>
                      <td><span className={cn("text-xs", p.stock <= 5 ? "text-destructive" : "")}>{p.stock}</span></td>
                      <td>{p.stock > 0 ? <Badge>Active</Badge> : <Badge tone="muted">Sold out</Badge>}</td>
                      <td className="p-4">
                        <div className="flex gap-1"><Button size="sm" variant="ghost"><Edit className="h-4 w-4" /></Button><Button size="sm" variant="ghost"><Trash2 className="h-4 w-4 text-destructive" /></Button></div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "orders" && (
            <div className="rounded-lg border border-border bg-background">
              <div className="flex items-center justify-between border-b border-border p-4">
                <h3 className="font-display text-xl">Orders</h3>
                <div className="flex gap-2"><Button variant="outline" size="sm">Export CSV</Button><Button variant="outline" size="sm">Print</Button></div>
              </div>
              <table className="w-full text-sm">
                <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr><th className="p-4">Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th><th>Status</th><th></th></tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { id: "MC-A19K22", c: "Amelia R.", d: "May 18", t: 879, pay: "PayPal", s: "Paid" },
                    { id: "MC-B22L45", c: "Daniel K.", d: "May 17", t: 159, pay: "Bank", s: "Pending" },
                    { id: "MC-C03M88", c: "Priya S.", d: "May 16", t: 489, pay: "PayPal", s: "Shipped" },
                    { id: "MC-E12P22", c: "Sophie B.", d: "May 14", t: 329, pay: "PayPal", s: "Refunded" },
                    { id: "MC-F88Q01", c: "Jin H.", d: "May 12", t: 999, pay: "Bank", s: "Cancelled" },
                  ].map((o) => (
                    <tr key={o.id}>
                      <td className="p-4 font-mono text-xs">{o.id}</td>
                      <td>{o.c}</td>
                      <td>{o.d}</td>
                      <td>{fmt(o.t)}</td>
                      <td>{o.pay}</td>
                      <td>
                        <select defaultValue={o.s} className="rounded-md border border-border bg-background px-2 py-1 text-xs">
                          {["Pending", "Paid", "Shipped", "Delivered", "Refunded", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="p-4"><Button size="sm" variant="ghost">View</Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "customers" && (
            <div className="rounded-lg border border-border bg-background">
              <div className="border-b border-border p-4"><h3 className="font-display text-xl">Customers</h3></div>
              <table className="w-full text-sm">
                <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="p-4">Name</th><th>Email</th><th>Orders</th><th>Spent</th><th></th></tr></thead>
                <tbody className="divide-y divide-border">
                  {[
                    { n: "Amelia R.", e: "amelia@example.com", o: 8, s: 4290 },
                    { n: "Daniel K.", e: "daniel@example.com", o: 3, s: 1240 },
                    { n: "Priya S.", e: "priya@example.com", o: 12, s: 7820 },
                  ].map((c) => (
                    <tr key={c.e}><td className="p-4 font-medium">{c.n}</td><td className="text-muted-foreground">{c.e}</td><td>{c.o}</td><td>{fmt(c.s)}</td><td className="p-4"><Button size="sm" variant="ghost">View</Button></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "reviews" && (
            <div className="space-y-3">
              {[
                { p: "Monaco Tote", a: "Amelia R.", r: 5, c: "Breathtaking. Aged beautifully.", s: "approved" },
                { p: "Noir Aviator Jacket", a: "Daniel K.", r: 5, c: "Best jacket I own.", s: "pending" },
                { p: "Signet Cardholder", a: "Jin H.", r: 2, c: "Stitching frayed.", s: "pending" },
              ].map((r, i) => (
                <div key={i} className="rounded-lg border border-border bg-background p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="text-sm font-semibold">{r.p}</p><p className="text-xs text-muted-foreground">by {r.a} · {r.r}★</p></div>
                    <Badge tone={r.s === "approved" ? "gold" : "muted"}>{r.s}</Badge>
                  </div>
                  <p className="mt-3 text-sm">{r.c}</p>
                  <div className="mt-4 flex gap-2"><Button size="sm" variant="outline">Approve</Button><Button size="sm" variant="ghost">Hide</Button><Button size="sm" variant="ghost" className="text-destructive">Delete</Button></div>
                </div>
              ))}
            </div>
          )}

          {tab === "coupons" && (
            <div className="rounded-lg border border-border bg-background">
              <div className="flex items-center justify-between border-b border-border p-4">
                <h3 className="font-display text-xl">Coupons & Discounts</h3>
                <Button className="bg-ink text-background hover:bg-ink/90"><Plus className="mr-2 h-4 w-4" />New coupon</Button>
              </div>
              <table className="w-full text-sm">
                <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="p-4">Code</th><th>Discount</th><th>Used</th><th>Expires</th><th></th></tr></thead>
                <tbody className="divide-y divide-border">
                  {[{ c: "WELCOME10", d: "10%", u: 124, e: "Dec 31" }, { c: "SUMMER25", d: "25%", u: 48, e: "Aug 30" }].map((co) => (
                    <tr key={co.c}><td className="p-4 font-mono">{co.c}</td><td>{co.d}</td><td>{co.u}</td><td>{co.e}</td><td className="p-4"><Button size="sm" variant="ghost"><Edit className="h-4 w-4" /></Button></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "content" && (
            <div className="grid gap-4 md:grid-cols-2">
              {["Homepage Banners", "About Page Content", "Contact Page Content", "Footer Content", "Policy Pages", "Featured Products", "Homepage Sections"].map((s) => (
                <div key={s} className="rounded-lg border border-border bg-background p-5 hover-lift">
                  <div className="flex items-center gap-3"><div className="rounded-md bg-gold-soft p-2 text-gold"><Image className="h-4 w-4" /></div><p className="font-medium">{s}</p></div>
                  <p className="mt-2 text-xs text-muted-foreground">Manage copy, images, and ordering.</p>
                  <Button size="sm" variant="outline" className="mt-4">Edit</Button>
                </div>
              ))}
            </div>
          )}

          {tab === "settings" && (
            <div className="grid gap-6 md:grid-cols-2">
              <Card title="Store information">
                <Field label="Store name" defaultValue="Leather Point" />
                <Field label="Support email" defaultValue="leatherpoint@gmail.com" />
                <Field label="Phone" defaultValue="+49 152 16164830" />
              </Card>
              <Card title="Brand">
                <Field label="Logo URL" placeholder="Supabase Storage path" />
                <div className="grid grid-cols-3 gap-2">
                  <Field label="Primary" defaultValue="#0A0A0A" />
                  <Field label="Accent" defaultValue="#D4AF37" />
                  <Field label="Background" defaultValue="#FFFFFF" />
                </div>
              </Card>
              <Card title="Social links">
                <Field label="Instagram" defaultValue="@leatherpoint" />
                <Field label="Facebook" />
                <Field label="Twitter" />
              </Card>
              <Card title="Shipping & returns">
                <Field label="Shipping fee (Germany)" defaultValue="€6.90" />
                <Field label="Return window" defaultValue="30 days" />
              </Card>
              <Card title="Bank payment info">
                <Field label="Bank name" defaultValue="Leather Point Bank" />
                <Field label="Account name" defaultValue="Leather Point GmbH" />
                <Field label="IBAN" defaultValue="DE00 0000 0000 0000 0000 00" />
                <Field label="SWIFT / BIC" defaultValue="LPMARBURG" />
              </Card>
              <Card title="PayPal">
                <Field label="Display name" defaultValue="Leather Point" />
                <Field label="Client ID" placeholder="paste PayPal client ID" />
              </Card>
              <Card title="Categories">
                <ul className="space-y-2">
                  {CATEGORIES.map((c) => <li key={c.id} className="flex justify-between rounded-md border border-border px-3 py-2 text-sm"><span>{c.label}</span><Button size="sm" variant="ghost"><Edit className="h-3 w-3" /></Button></li>)}
                </ul>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, delta }: { icon: typeof Package; label: string; value: string; delta: string }) {
  return (
    <div className="rounded-lg border border-border bg-background p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        <div className="rounded-md bg-gold-soft p-2 text-gold"><Icon className="h-4 w-4" /></div>
      </div>
      <p className="mt-3 font-display text-3xl">{value}</p>
      {delta && <p className="mt-1 flex items-center gap-1 text-xs text-emerald-700"><TrendingUp className="h-3 w-3" />{delta}</p>}
    </div>
  );
}

function Badge({ children, tone = "gold" }: { children: React.ReactNode; tone?: "gold" | "muted" }) {
  return <span className={cn("rounded-full px-3 py-1 text-xs", tone === "gold" ? "bg-gold-soft text-foreground" : "bg-muted text-muted-foreground")}>{children}</span>;
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-background p-5">
      <h3 className="font-display text-lg">{title}</h3>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, defaultValue, placeholder }: { label: string; defaultValue?: string; placeholder?: string }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <input defaultValue={defaultValue} placeholder={placeholder} className="rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none" />
    </label>
  );
}
