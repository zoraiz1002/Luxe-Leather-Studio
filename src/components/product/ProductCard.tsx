import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { useCart, useWishlist } from "@/lib/cart-store";
import { fmt } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const add = useCart((s) => s.add);
  const wish = useWishlist();
  const wished = wish.ids.includes(product.id);
  const onSale = !!product.discountPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.05 }}
      className="group relative"
    >
      <Link to="/products/$slug" params={{ slug: product.slug }} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.newArrival && (
              <span className="rounded-sm bg-ink px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-background">
                New
              </span>
            )}
            {onSale && (
              <span className="rounded-sm bg-gold px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-foreground">
                Sale
              </span>
            )}
            {product.stock <= 5 && product.stock > 0 && (
              <span className="rounded-sm bg-background/90 px-2 py-1 text-[10px] font-medium uppercase tracking-wider">
                Only {product.stock} left
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              wish.toggle(product.id);
            }}
            aria-label="Wishlist"
            className="absolute right-3 top-3 rounded-full bg-background/90 p-2 shadow-sm transition hover:bg-background"
          >
            <Heart className={cn("h-4 w-4", wished && "fill-gold text-gold")} />
          </button>
          {/* Quick add */}
          <button
            onClick={(e) => {
              e.preventDefault();
              add(product);
            }}
            className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-2 rounded-md bg-ink py-2.5 text-xs font-medium uppercase tracking-wider text-background opacity-0 transition-all duration-300 hover:bg-foreground group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Quick add
          </button>
        </div>
        <div className="mt-3 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-medium leading-snug">{product.name}</h3>
            <div className="flex shrink-0 items-center gap-0.5 text-xs text-muted-foreground">
              <Star className="h-3 w-3 fill-gold text-gold" />
              <span>{product.rating}</span>
              <span className="text-muted-foreground/70">({product.reviewCount})</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onSale ? (
              <>
                <span className="text-sm font-semibold">{fmt(product.discountPrice!)}</span>
                <span className="text-xs text-muted-foreground line-through">
                  {fmt(product.price)}
                </span>
              </>
            ) : (
              <span className="text-sm font-semibold">{fmt(product.price)}</span>
            )}
            {product.stock === 0 && (
              <span className="ml-auto text-xs text-destructive">Sold out</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
