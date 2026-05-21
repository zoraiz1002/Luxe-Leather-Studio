import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/product/ProductCard";
import { CATEGORIES, getProducts, type Category } from "@/data/products";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Sort = "featured" | "price-asc" | "price-desc" | "newest" | "rating";

interface ShopSearch {
  category?: Category;
  sort?: Sort;
  q?: string;
}

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): ShopSearch => ({
    category: s.category as Category | undefined,
    sort: (s.sort as Sort) ?? "featured",
    q: (s.q as string) ?? "",
  }),
  head: () => ({
    meta: [
      { title: "Shop — Leather Point" },
      { name: "description", content: "Browse hand-finished leather jackets, bags, wallets and accessories." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const all = getProducts();

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [colors, setColors] = useState<string[]>([]);
  const [gender, setGender] = useState<string>("");
  const [flags, setFlags] = useState({ best: false, new: false, inStock: false });
  const [query, setQuery] = useState(search.q ?? "");
  const [mobileFilters, setMobileFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = all.slice();
    if (search.category) list = list.filter((p) => p.category === search.category);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)));
    }
    list = list.filter((p) => {
      const price = p.discountPrice ?? p.price;
      return price >= minPrice && price <= maxPrice;
    });
    if (colors.length) list = list.filter((p) => p.colors.some((c) => colors.includes(c)));
    if (gender) list = list.filter((p) => p.gender === gender);
    if (flags.best) list = list.filter((p) => p.bestSeller);
    if (flags.new) list = list.filter((p) => p.newArrival);
    if (flags.inStock) list = list.filter((p) => p.stock > 0);

    switch (search.sort) {
      case "price-asc": list.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price)); break;
      case "price-desc": list.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price)); break;
      case "newest": list.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      default: list.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    }
    return list;
  }, [all, search, query, minPrice, maxPrice, colors, gender, flags]);

  const allColors = Array.from(new Set(all.flatMap((p) => p.colors)));

  const Filters = (
    <aside className="space-y-7">
      <FilterSection title="Category">
        <button
          onClick={() => navigate({ search: { ...search, category: undefined } })}
          className={cn("block w-full text-left text-sm", !search.category ? "font-semibold text-gold" : "text-muted-foreground hover:text-foreground")}
        >
          All Products
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => navigate({ search: { ...search, category: c.id } })}
            className={cn("block w-full text-left text-sm", search.category === c.id ? "font-semibold text-gold" : "text-muted-foreground hover:text-foreground")}
          >
            {c.label}
          </button>
        ))}
      </FilterSection>

      <FilterSection title="Price">
        <div className="flex items-center gap-2 text-xs">
          <input type="number" value={minPrice} onChange={(e) => setMinPrice(+e.target.value)} className="w-full rounded border border-border px-2 py-1.5" />
          <span>—</span>
          <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full rounded border border-border px-2 py-1.5" />
        </div>
        <input
          type="range" min={0} max={2000} step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)}
          className="mt-3 w-full accent-[oklch(0.78_0.14_85)]"
        />
      </FilterSection>

      <FilterSection title="Color">
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => {
            const on = colors.includes(c);
            return (
              <button
                key={c}
                onClick={() => setColors((cs) => on ? cs.filter((x) => x !== c) : [...cs, c])}
                className={cn("rounded-full border px-3 py-1 text-xs transition", on ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground")}
              >
                {c}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Gender / Style">
        {[{ v: "", l: "All" }, { v: "men", l: "Men" }, { v: "women", l: "Women" }, { v: "unisex", l: "Unisex" }].map((g) => (
          <label key={g.v} className="flex items-center gap-2 text-sm">
            <input type="radio" name="gender" checked={gender === g.v} onChange={() => setGender(g.v)} className="accent-[oklch(0.78_0.14_85)]" />
            {g.l}
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Other">
        {[
          { k: "best", l: "Best Seller" },
          { k: "new", l: "New Arrival" },
          { k: "inStock", l: "In Stock" },
        ].map((f) => (
          <label key={f.k} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={flags[f.k as keyof typeof flags]}
              onChange={(e) => setFlags({ ...flags, [f.k]: e.target.checked })}
              className="accent-[oklch(0.78_0.14_85)]"
            />
            {f.l}
          </label>
        ))}
      </FilterSection>
    </aside>
  );

  return (
    <SiteLayout>
      {/* Banner */}
      <div className="bg-secondary/40 py-12 md:py-16">
        <div className="container-x">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Shop</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">
            {search.category ? CATEGORIES.find((c) => c.id === search.category)?.label : "The Collection"}
          </h1>
          <nav className="mt-3 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <span className="mx-2">/</span>
            <span>Shop</span>
            {search.category && (
              <>
                <span className="mx-2">/</span>
                <span className="text-foreground">{CATEGORIES.find((c) => c.id === search.category)?.label}</span>
              </>
            )}
          </nav>
        </div>
      </div>

      <div className="container-x grid gap-10 py-12 lg:grid-cols-[260px_1fr]">
        <div className="hidden lg:block">{Filters}</div>

        <div>
          {/* Toolbar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 md:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-md border border-border bg-background py-2.5 pl-10 pr-4 text-sm focus:border-foreground focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setMobileFilters(true)}>
                <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
              </Button>
              <select
                value={search.sort}
                onChange={(e) => navigate({ search: { ...search, sort: e.target.value as Sort } })}
                className="rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-foreground focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="newest">Newest</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <p className="mb-6 text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> products
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border py-24 text-center">
              <p className="font-display text-2xl">No products match these filters.</p>
              <p className="mt-2 text-sm text-muted-foreground">Try adjusting your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      {mobileFilters && (
        <div className="fixed inset-0 z-50 bg-background lg:hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-4">
            <h3 className="font-display text-xl">Filters</h3>
            <button onClick={() => setMobileFilters(false)} aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="overflow-y-auto p-4">{Filters}</div>
        </div>
      )}
    </SiteLayout>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
