import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useCart, cartSubtotal } from "@/lib/cart-store";
import { fmt } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — Leather Point" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, setQty, remove } = useCart();
  const subtotal = cartSubtotal(items);
  const shipping = subtotal === 0 ? 0 : 6.9;
  const total = subtotal + shipping;

  return (
    <SiteLayout>
      <div className="container-x py-16">
        <h1 className="font-display text-5xl">Cart</h1>
        <p className="mt-2 text-muted-foreground">{items.length} item(s)</p>

        {items.length === 0 ? (
          <div className="mt-16 rounded-lg border border-dashed border-border py-24 text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-6 font-display text-2xl">Your cart is empty</p>
            <Button asChild className="mt-6 bg-ink text-background hover:bg-ink/90">
              <Link to="/shop">Continue shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">
            <ul className="divide-y divide-border border-y border-border">
              {items.map((it) => (
                <li key={it.productId} className="flex gap-5 py-6">
                  <Link to="/products/$slug" params={{ slug: it.slug }} className="h-32 w-28 shrink-0 overflow-hidden rounded-md bg-muted">
                    <img src={it.image} alt={it.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <div>
                        <Link to="/products/$slug" params={{ slug: it.slug }} className="font-medium hover:text-gold">{it.name}</Link>
                        {(it.color || it.size) && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {[it.color, it.size].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </div>
                      <button onClick={() => remove(it.productId)} aria-label="Remove">
                        <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between">
                      <div className="flex items-center rounded-md border border-border">
                        <button className="p-2" onClick={() => setQty(it.productId, it.quantity - 1)}><Minus className="h-3.5 w-3.5" /></button>
                        <span className="min-w-10 text-center text-sm">{it.quantity}</span>
                        <button className="p-2" onClick={() => setQty(it.productId, it.quantity + 1)}><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <p className="font-medium">{fmt(it.price * it.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-lg border border-border bg-secondary/40 p-6">
              <h2 className="font-display text-xl">Order Summary</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-medium">{fmt(subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Shipping (Germany)</dt><dd className="font-medium">{shipping === 0 ? "—" : fmt(shipping)}</dd></div>
                <div className="flex justify-between border-t border-border pt-3"><dt>Total</dt><dd className="font-display text-xl">{fmt(total)}</dd></div>
              </dl>
              <Button asChild size="lg" className="mt-6 w-full bg-ink text-background hover:bg-ink/90">
                <Link to="/checkout">Proceed to checkout</Link>
              </Button>
              <Link to="/shop" className="mt-3 block text-center text-xs text-muted-foreground hover:text-foreground">
                or continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
