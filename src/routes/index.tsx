import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, Award, Truck, ShieldCheck, RotateCcw, Star, Instagram,
} from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/product/ProductCard";
import {
  CATEGORIES, getBestSellers, getNewArrivals, TESTIMONIALS,
} from "@/data/products";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Leather Point — Premium Leather Goods, Marburg" },
      { name: "description", content: "Hand-finished leather jackets, bags, wallets and accessories. Built for a lifetime." },
      { property: "og:title", content: "Leather Point — Premium Leather Goods" },
      { property: "og:description", content: "Premium leather, designed for now." },
    ],
  }),
  component: HomePage,
});

const HERO_IMG = "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1600&q=85";
const STORY_IMG = "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=1200&q=85";
const GALLERY = [
  "photo-1584917865442-de89df76afd3",
  "photo-1551028719-00167b16eac5",
  "photo-1627123424574-724758594e93",
  "photo-1590874103328-eac38a683ce7",
  "photo-1548036328-c9fa89d128fa",
  "photo-1601924994987-69e26d50dc26",
].map((i) => `https://images.unsplash.com/${i}?w=600&q=80`);

function HomePage() {
  const best = getBestSellers();
  const newArr = getNewArrivals();

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink text-background">
        <img
          src={HERO_IMG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="container-x relative z-10 grid min-h-[88vh] items-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.4em] text-gold">
              Atelier · Est. 1987
            </p>
            <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
              Leather that <span className="text-gold-gradient italic">outlives</span> the trend.
            </h1>
            <p className="mt-6 max-w-xl text-base text-background/75 md:text-lg">
              Full-grain Italian hides. Hand-stitched in small batches. Each piece earns its
              character over decades, not seasons.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90">
                <Link to="/shop">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background">
                <Link to="/shop">View Collections</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-background hover:bg-background/10 hover:text-background">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em] text-background/60">
              <span>★ 4.9 · 2,300+ Reviews</span>
              <span>Paid Shipping Across Germany</span>
              <span>30-Day Returns</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-20 md:py-28">
        <SectionHeader
          eyebrow="The Collections"
          title="Crafted by category"
          subtitle="From everyday carry to investment outerwear."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                to="/shop"
                search={{ category: c.id }}
                className="group block hover-lift"
              >
                <div className="aspect-square overflow-hidden rounded-full bg-muted ring-1 ring-border">
                  <img
                    src={c.image}
                    alt={c.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <p className="mt-4 text-center text-sm font-medium tracking-wide group-hover:text-gold">
                  {c.label}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-secondary/50 py-20 md:py-28">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Most Loved"
              title="Best Sellers"
              subtitle="The pieces our community can't stop talking about."
              align="left"
            />
            <Link
              to="/shop"
              className="hidden shrink-0 items-center gap-2 text-sm font-medium tracking-wide text-foreground hover:text-gold md:inline-flex"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {best.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="container-x py-20 md:py-28">
        <SectionHeader
          eyebrow="Just In"
          title="New Arrivals"
          subtitle="Fresh from the workshop."
        />
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {newArr.slice(0, 4).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-border bg-ink py-20 text-background md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="The Leather Point Difference"
            title="Why we're chosen"
            subtitle="Six reasons our customers come back."
            light
          />
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, title: "Full-Grain Only", desc: "The top 5% of hides. No corrections, no shortcuts." },
              { icon: ShieldCheck, title: "Lifetime Repairs", desc: "We mend what we make. Forever." },
              { icon: Truck, title: "Germany-Wide Shipping", desc: "Paid tracked & insured delivery anywhere in Germany." },
              { icon: RotateCcw, title: "30-Day Returns", desc: "Try it in your life. Change your mind freely." },
            ].map((f) => (
              <div key={f.title} className="group">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition group-hover:bg-gold group-hover:text-gold-foreground">
                  <f.icon className="h-5 w-5" />
                </div>
                <h4 className="mt-5 font-display text-xl">{f.title}</h4>
                <p className="mt-2 text-sm text-background/70">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MATERIAL STORY */}
      <section className="container-x grid items-center gap-16 py-20 md:grid-cols-2 md:py-28">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="aspect-[4/5] overflow-hidden rounded-lg bg-muted"
        >
          <img src={STORY_IMG} alt="Leather craftsmanship" className="h-full w-full object-cover" />
        </motion.div>
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Material Matters</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Hides chosen by hand. Stitched by master craftsmen.
          </h2>
          <p className="mt-6 text-muted-foreground">
            We source from family-run tanneries in Tuscany — slow vegetable tanning, no chrome,
            no shortcuts. Every cut, every seam is inspected before it leaves the atelier.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {["Vegetable-tanned · biodegradable", "Solid brass hardware · lifetime guarantee", "Saddle-stitched by hand"].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold" />
                {t}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-10 bg-ink text-background hover:bg-ink/90">
            <Link to="/about">Our Craft Story <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary/50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="From Our Community"
            title="Loved by thousands"
            subtitle="4.9 average · 2,300+ verified reviews"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-lg border border-border bg-background p-6 shadow-sm hover-lift"
              >
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed">"{t.quote}"</p>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="container-x py-20 md:py-28">
        <SectionHeader
          eyebrow="@leatherpoint"
          title="As worn by you"
          subtitle="Tag us — be featured."
        />
        <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
          {GALLERY.map((src, i) => (
            <a key={i} href="#" className="group relative aspect-square overflow-hidden bg-muted">
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition group-hover:bg-ink/40">
                <Instagram className="h-6 w-6 text-background opacity-0 transition group-hover:opacity-100" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-gold-soft py-20 md:py-24">
        <div className="container-x text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-foreground/60">Stay in touch</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            10% off your first order
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Subscribe for new drops, limited editions, and an early look at our seasonal capsules.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="flex-1 rounded-md border border-foreground/20 bg-background px-4 py-3 text-sm focus:border-foreground focus:outline-none"
            />
            <Button type="submit" size="lg" className="bg-ink text-background hover:bg-ink/90">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}

function SectionHeader({
  eyebrow, title, subtitle, align = "center", light = false,
}: { eyebrow: string; title: string; subtitle?: string; align?: "left" | "center"; light?: boolean }) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <p className={`text-xs uppercase tracking-[0.4em] ${light ? "text-gold" : "text-gold"}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{title}</h2>
      {subtitle && (
        <p className={`mx-auto mt-3 max-w-xl ${light ? "text-background/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
