import { Link, useRouterState } from "@tanstack/react-router";
import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { CATEGORIES } from "@/data/products";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const items = useCart((s) => s.items);
  const openCart = useCart((s) => s.open);
  const count = items.reduce((a, i) => a + i.quantity, 0);
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="hidden border-b border-border/40 bg-ink py-1.5 text-center text-xs tracking-[0.25em] text-background/80 md:block">
        PAID SHIPPING ANYWHERE IN GERMANY · 30-DAY RETURNS
      </div>
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
        <button
          aria-label="Open menu"
          className="lg:hidden"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
            Leather<span className="text-gold-gradient"> Point</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onMouseEnter={() => setMegaOpen(n.to === "/shop")}
              onMouseLeave={() => setMegaOpen(false)}
              className={cn(
                "relative text-sm font-medium tracking-wide transition-colors hover:text-foreground",
                pathname === n.to ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {n.label}
              <span
                className={cn(
                  "absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300",
                  pathname === n.to ? "w-full" : "w-0",
                )}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <Link to="/shop" aria-label="Search" className="hidden md:inline-flex">
            <Search className="h-5 w-5" />
          </Link>
          <Link to="/account" aria-label="Account">
            <User className="h-5 w-5" />
          </Link>
          <Link to="/account" aria-label="Wishlist" className="hidden md:inline-flex">
            <Heart className="h-5 w-5" />
          </Link>
          <button onClick={openCart} aria-label="Open cart" className="relative">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-gold-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mega menu */}
      {megaOpen && (
        <div
          onMouseEnter={() => setMegaOpen(true)}
          onMouseLeave={() => setMegaOpen(false)}
          className="absolute left-0 right-0 hidden border-t border-border/60 bg-background/95 shadow-xl backdrop-blur-xl lg:block"
        >
          <div className="container-x grid grid-cols-4 gap-6 py-8">
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to="/shop"
                search={{ category: c.id }}
                className="group block"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-md bg-muted">
                  <img
                    src={c.image}
                    alt={c.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-sm font-medium tracking-wide group-hover:text-gold">
                  {c.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-background lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <span className="font-display text-2xl">Leather Point</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-4 pt-6">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border/60 py-4 text-lg font-medium"
              >
                {n.label}
              </Link>
            ))}
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Categories
            </p>
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                to="/shop"
                search={{ category: c.id }}
                onClick={() => setMobileOpen(false)}
                className="border-b border-border/40 py-3 text-sm"
              >
                {c.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
