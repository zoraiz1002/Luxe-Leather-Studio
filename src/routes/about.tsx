import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Leather Point" },
      { name: "description", content: "Heritage, craftsmanship, and the materials that built Leather Point." },
      { property: "og:title", content: "Our Story — Leather Point" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative isolate bg-ink py-32 text-background md:py-44">
        <img
          src="https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=1600&q=85"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 to-ink" />
        <div className="container-x relative z-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Our Story</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl">
            Three generations of <span className="italic text-gold-gradient">leather</span>.
          </h1>
          <p className="mt-6 max-w-xl text-background/75">
            Founded in 1987 in a small Tuscan workshop, Leather Point is a family atelier devoted
            to the slow craft of full-grain leather.
          </p>
        </div>
      </section>

      <section className="container-x grid gap-16 py-20 md:grid-cols-2 md:py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Mission</p>
          <h2 className="mt-3 font-display text-4xl">Pieces that earn their place.</h2>
          <p className="mt-5 text-muted-foreground">
            In a world of disposable fashion, we build the opposite: objects that grow more
            beautiful with use. Every product we make is designed to be repaired, loved, and
            passed down.
          </p>
        </motion.div>
        <div className="overflow-hidden rounded-lg">
          <img src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1000&q=85" alt="" className="h-full w-full object-cover" />
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="container-x">
          <p className="text-center text-xs uppercase tracking-[0.4em] text-gold">Our Values</p>
          <h2 className="mt-3 text-center font-display text-4xl md:text-5xl">
            Craftsmanship · Quality · Durability · Elegance
          </h2>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Craftsmanship", d: "Saddle-stitched by hand. Edges burnished and waxed. Every detail considered." },
              { t: "Quality", d: "Top 5% full-grain hides. Brass hardware. Cotton-twill linings." },
              { t: "Durability", d: "Built to age, not wear out. Free lifetime repairs on every piece." },
              { t: "Elegance", d: "Restrained design. Confident silhouettes. Made to last beyond seasons." },
            ].map((v, i) => (
              <motion.div
                key={v.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-lg border border-border bg-background p-6"
              >
                <p className="font-display text-2xl text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-xl">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="container-x grid items-center gap-16 py-20 md:grid-cols-2 md:py-28">
        <div className="order-2 md:order-1">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Materials & Care</p>
          <h2 className="mt-3 font-display text-4xl">Sourced slowly, finished by hand.</h2>
          <p className="mt-5 text-muted-foreground">
            We work only with vegetable-tanned hides from Tuscan tanneries certified by the
            Consorzio Vera Pelle. No chrome, no shortcuts, no compromise on welfare.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {[
              "Full-grain Italian leather, never bonded",
              "Solid brass and gold-plated hardware",
              "Hand-burnished and waxed edges",
              "Lined in cotton twill or pigskin",
            ].map((t) => (
              <li key={t} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold" />{t}</li>
            ))}
          </ul>
        </div>
        <img
          src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1000&q=85"
          alt=""
          className="order-1 aspect-[4/5] w-full rounded-lg object-cover md:order-2"
        />
      </section>

      {/* Trust */}
      <section className="bg-ink py-20 text-background md:py-28">
        <div className="container-x text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gold">Why Leather Point</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl md:text-5xl">
            Trusted by 50,000+ customers across 60 countries.
          </h2>
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { v: "37yrs", l: "Of craft" },
              { v: "4.9★", l: "Avg rating" },
              { v: "60+", l: "Countries" },
              { v: "Lifetime", l: "Repairs" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display text-4xl text-gold md:text-5xl">{s.v}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-background/60">{s.l}</p>
              </div>
            ))}
          </div>
          <Button asChild size="lg" className="mt-12 bg-gold text-gold-foreground hover:bg-gold/90">
            <Link to="/shop">Discover the Collection</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
