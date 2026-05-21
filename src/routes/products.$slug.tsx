import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag, Star, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/product/ProductCard";
import { getProduct, getRelated, type Product } from "@/data/products";
import { useCart, useWishlist } from "@/lib/cart-store";
import { fmt } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Leather Point` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:image", content: loaderData.product.images[0] },
        ]
      : [],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-x py-32 text-center">
        <h1 className="font-display text-5xl">Product not found</h1>
        <Button asChild className="mt-8"><Link to="/shop">Back to shop</Link></Button>
      </div>
    </SiteLayout>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes?.[0]);
  const [tab, setTab] = useState<"desc" | "materials" | "care" | "reviews">("desc");

  const add = useCart((s) => s.add);
  const openCart = useCart((s) => s.open);
  const wish = useWishlist();
  const wished = wish.ids.includes(product.id);
  const onSale = !!product.discountPrice;
  const related = getRelated(product);

  const handleAdd = () => add(product, { color, size, quantity: qty });
  const handleBuyNow = () => { handleAdd(); openCart(); };

  return (
    <SiteLayout>
      <div className="container-x py-8">
        <nav className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-foreground">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <section className="container-x grid gap-12 pb-16 md:grid-cols-2 md:gap-16">
        {/* Gallery */}
        <div>
          <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted">
            <img src={product.images[imgIdx]} alt={product.name} className="h-full w-full object-cover" />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={cn("aspect-square overflow-hidden rounded-md bg-muted ring-2 transition", imgIdx === i ? "ring-gold" : "ring-transparent hover:ring-border")}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">{product.category.replace("-", " ")}</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className={cn("h-4 w-4", j < Math.round(product.rating) ? "fill-gold text-gold" : "text-border")} />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">{product.rating} ({product.reviewCount} reviews)</span>
            </div>
            <span className={cn("text-xs font-medium uppercase tracking-wider", product.stock > 0 ? "text-emerald-700" : "text-destructive")}>
              {product.stock > 0 ? `In stock` : "Sold out"}
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            {onSale ? (
              <>
                <span className="font-display text-3xl">{fmt(product.discountPrice!)}</span>
                <span className="text-lg text-muted-foreground line-through">{fmt(product.price)}</span>
                <span className="rounded-sm bg-gold px-2 py-1 text-[10px] font-semibold uppercase text-gold-foreground">
                  Save {fmt(product.price - product.discountPrice!)}
                </span>
              </>
            ) : (
              <span className="font-display text-3xl">{fmt(product.price)}</span>
            )}
          </div>

          <p className="mt-6 text-muted-foreground">{product.description}</p>

          {/* Color */}
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">Color: <span className="text-muted-foreground">{color}</span></p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn("rounded-full border px-4 py-2 text-xs transition", color === c ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground")}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          {product.sizes && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">Size: <span className="text-muted-foreground">{size}</span></p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={cn("min-w-12 rounded-md border px-3 py-2 text-sm transition", size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground")}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-md border border-border">
              <button className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="h-4 w-4" /></button>
              <span className="min-w-10 text-center text-sm font-medium">{qty}</span>
              <button className="p-3" onClick={() => setQty((q) => q + 1)}><Plus className="h-4 w-4" /></button>
            </div>
            <Button size="lg" onClick={handleAdd} disabled={product.stock === 0} className="flex-1 bg-ink text-background hover:bg-ink/90">
              <ShoppingBag className="mr-2 h-4 w-4" /> Add to cart
            </Button>
            <Button size="lg" variant="outline" onClick={() => wish.toggle(product.id)} className="shrink-0">
              <Heart className={cn("h-4 w-4", wished && "fill-gold text-gold")} />
            </Button>
          </div>
          <Button size="lg" onClick={handleBuyNow} disabled={product.stock === 0} className="mt-3 w-full bg-gold text-gold-foreground hover:bg-gold/90">
            Buy Now
          </Button>

          {/* Trust */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6 text-xs">
            <Trust icon={Truck} label="Paid shipping in Germany" />
            <Trust icon={RotateCcw} label="30-day returns" />
            <Trust icon={ShieldCheck} label="Lifetime repairs" />
          </div>

          {/* Tabs */}
          <div className="mt-10">
            <div className="flex gap-6 border-b border-border">
              {[
                { id: "desc", label: "Description" },
                { id: "materials", label: "Materials" },
                { id: "care", label: "Care" },
                { id: "reviews", label: `Reviews (${product.reviewCount})` },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as typeof tab)}
                  className={cn("relative pb-3 text-sm font-medium tracking-wide", tab === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  {t.label}
                  {tab === t.id && <span className="absolute -bottom-px left-0 h-0.5 w-full bg-gold" />}
                </button>
              ))}
            </div>
            <div className="prose prose-sm mt-5 max-w-none text-sm text-muted-foreground">
              {tab === "desc" && <p>{product.description}</p>}
              {tab === "materials" && <ul className="space-y-1">{product.materials.map((m) => <li key={m}>• {m}</li>)}</ul>}
              {tab === "care" && <ul className="space-y-1">{product.care.map((m) => <li key={m}>• {m}</li>)}</ul>}
              {tab === "reviews" && (
                <div className="space-y-5">
                  {[
                    { name: "Anna L.", rating: 5, comment: "Absolutely stunning. The leather smells incredible." },
                    { name: "Marco T.", rating: 5, comment: "Worth every penny. Already wearing in beautifully." },
                    { name: "Sophie B.", rating: 4, comment: "Lovely product, shipping was a bit slow." },
                  ].map((r) => (
                    <div key={r.name} className="rounded-md border border-border p-4">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-foreground">{r.name}</p>
                        <div className="flex">
                          {Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="h-3 w-3 fill-gold text-gold" />)}
                        </div>
                      </div>
                      <p className="mt-2">{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-secondary/40 py-16 md:py-24">
          <div className="container-x">
            <h2 className="font-display text-3xl md:text-4xl">You may also love</h2>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}

function Trust({ icon: Icon, label }: { icon: typeof Truck; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <Icon className="h-5 w-5 text-gold" />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
