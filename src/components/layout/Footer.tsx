import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-ink text-background">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-display text-3xl">
            Leather<span className="text-gold"> Point</span>
          </p>
          <p className="mt-4 max-w-sm text-sm text-background/65">
            Premium leather goods, hand-finished in small batches. Built for a lifetime,
            designed for now.
          </p>
          <address className="mt-5 not-italic text-sm text-background/65 space-y-0.5">
            <p>Bahnhofstraße 36</p>
            <p>35037 Marburg, Germany</p>
            <p className="pt-2"><a href="tel:+4915216164830" className="hover:text-gold">+49 152 16164830</a></p>
            <p><a href="mailto:leatherpoint@gmail.com" className="hover:text-gold">leatherpoint@gmail.com</a></p>
          </address>
          <div className="mt-6 flex gap-4">
            {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social" className="rounded-full border border-background/20 p-2 transition hover:border-gold hover:text-gold">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm text-background/70">
            <li><Link to="/shop" className="hover:text-gold">All Products</Link></li>
            <li><Link to="/shop" className="hover:text-gold">Jackets</Link></li>
            <li><Link to="/shop" className="hover:text-gold">Bags</Link></li>
            <li><Link to="/shop" className="hover:text-gold">Wallets</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-background/70">
            <li><Link to="/about" className="hover:text-gold">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link to="/account" className="hover:text-gold">My Account</Link></li>
            <li><Link to="/admin" className="hover:text-gold">Admin</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-gold">Support</h4>
          <ul className="mt-4 space-y-2 text-sm text-background/70">
            <li>Shipping & Returns</li>
            <li>Care Guide</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-background/50">
            Payments
          </p>
          <p className="mt-2 text-xs text-background/60">PayPal · Bank Transfer</p>
        </div>
      </div>
      <div className="border-t border-background/10 py-6 text-center text-xs text-background/50">
        © {new Date().getFullYear()} Leather Point. All rights reserved.
      </div>
    </footer>
  );
}
