import { Link } from "@tanstack/react-router";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart, cartSubtotal } from "@/lib/cart-store";
import { fmt } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, close, setQty, remove } = useCart();
  const subtotal = cartSubtotal(items);

  return (
    <>
      <div
        onClick={close}
        className={cn(
          "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h3 className="font-display text-xl">Your Cart ({items.length})</h3>
          <button onClick={close} aria-label="Close cart">
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="rounded-full bg-muted p-6">
              <Trash2 className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="mt-4 font-display text-lg">Your cart is empty</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Discover pieces that last a lifetime.
            </p>
            <Button asChild onClick={close} className="mt-6 bg-ink text-background hover:bg-ink/90">
              <Link to="/shop">Browse the collection</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="space-y-5">
                {items.map((it) => (
                  <li key={it.productId} className="flex gap-4">
                    <Link
                      to="/products/$slug"
                      params={{ slug: it.slug }}
                      onClick={close}
                      className="block h-24 w-20 shrink-0 overflow-hidden rounded-md bg-muted"
                    >
                      <img src={it.image} alt={it.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <p className="text-sm font-medium leading-snug">{it.name}</p>
                        <button onClick={() => remove(it.productId)} aria-label="Remove">
                          <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                        </button>
                      </div>
                      {(it.color || it.size) && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {[it.color, it.size].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-border">
                          <button
                            className="p-1.5"
                            onClick={() => setQty(it.productId, it.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs">{it.quantity}</span>
                          <button
                            className="p-1.5"
                            onClick={() => setQty(it.productId, it.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <p className="text-sm font-medium">{fmt(it.price * it.quantity)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4 border-t border-border px-6 py-5">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{fmt(subtotal)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping & taxes calculated at checkout.
              </p>
              <Button
                asChild
                onClick={close}
                className="w-full bg-ink text-background hover:bg-ink/90"
              >
                <Link to="/checkout">Checkout · {fmt(subtotal)}</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                onClick={close}
                className="w-full border-border"
              >
                <Link to="/cart">View cart</Link>
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
