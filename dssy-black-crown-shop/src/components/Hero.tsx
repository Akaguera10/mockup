import { Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import teeFront from "@/assets/tee-front.jpg";
import { DssyLogo } from "./DssyLogo";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.10),transparent_60%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-6 lg:py-24">
        <div className="order-2 lg:order-1">
          <p className="text-eyebrow">Drop 001 · Édition limitée</p>
          <h1 className="font-display mt-4 text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
            DSSY
            <span className="mt-2 block text-4xl sm:text-5xl lg:text-6xl">Wear the Crown</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Un seul tee. Coton lourd 240g, coupe oversize, sérigraphie durable. Fabriqué en petite
            série — quand c'est parti, c'est parti.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/produit"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-xs font-bold tracking-[0.24em] text-primary-foreground uppercase hover:shadow-glow"
            >
              Shop Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              hash="produit"
              className="btn-press inline-flex items-center justify-center rounded-full border border-border px-8 py-4 text-xs font-bold tracking-[0.24em] text-silver uppercase hover:border-foreground hover:text-foreground"
            >
              Voir le produit
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-foreground text-foreground" />
              ))}
            </div>
            <p className="text-xs text-silver">4,9/5 · 842 avis vérifiés</p>
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <div className="relative mx-auto max-w-lg overflow-hidden rounded-sm border border-border bg-surface">
            <img
              src={teeFront}
              alt="DSSY Classic Tee noir avec logo ovale DSSY sur la poitrine"
              width={1024}
              height={1280}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
            <DssyLogo className="pointer-events-none absolute top-[35.5%] left-1/2 w-[15%] -translate-x-1/2 -translate-y-1/2" />
          </div>
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border bg-background px-4 py-2 text-[10px] font-bold tracking-[0.22em] uppercase">
            45 € · Édition limitée
          </span>
        </div>
      </div>
    </section>
  );
}
