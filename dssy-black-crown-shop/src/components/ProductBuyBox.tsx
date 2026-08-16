import { useState } from "react";
import { Flame, Minus, Plus, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import teeFront from "@/assets/tee-front.jpg";
import teeDetail from "@/assets/tee-detail.jpg";
import teeSleeve from "@/assets/tee-sleeve.jpg";
import { DssyLogo } from "./DssyLogo";
import { useCart } from "@/lib/cart";
import { PRODUCT, formatPrice } from "@/lib/product";
import { cn } from "@/lib/utils";

const VIEWS = [
  { src: teeFront, alt: "DSSY Classic Tee, vue de face", overlay: true, label: "Face" },
  { src: teeDetail, alt: "Détail de la sérigraphie du logo DSSY", overlay: false, label: "Logo" },
  { src: teeSleeve, alt: "Graphique globe et étoile sur la manche gauche", overlay: false, label: "Manche" },
];

export function ProductBuyBox({ eager = false }: { eager?: boolean }) {
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);
  const [error, setError] = useState(false);

  const view = VIEWS[active];

  const handleAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    setError(false);
    add(size, qty);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Galerie */}
      <div>
        <div className="relative overflow-hidden rounded-sm border border-border bg-surface">
          <img
            src={view.src}
            alt={view.alt}
            width={1024}
            height={1280}
            loading={eager ? "eager" : "lazy"}
            className="aspect-[4/5] w-full object-cover"
          />
          {view.overlay && (
            <DssyLogo className="pointer-events-none absolute top-[35.5%] left-1/2 w-[15%] -translate-x-1/2 -translate-y-1/2" />
          )}
          <span className="absolute top-4 left-4 rounded-full bg-foreground px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-background uppercase">
            Édition limitée
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {VIEWS.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Voir : ${item.label}`}
              className={cn(
                "btn-press relative overflow-hidden rounded-sm border bg-surface",
                active === index ? "border-foreground" : "border-border hover:border-silver-dim",
              )}
            >
              <img
                src={item.src}
                alt={item.alt}
                width={1024}
                height={1280}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
              {item.overlay && (
                <DssyLogo className="pointer-events-none absolute top-[38%] left-1/2 w-[26%] -translate-x-1/2 -translate-y-1/2" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Achat */}
      <div className="lg:pt-4">
        <p className="text-eyebrow">Drop 001 · Unisexe</p>
        <h2 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">DSSY Classic Tee</h2>

        <div className="mt-4 flex items-end gap-3">
          <span className="text-3xl font-semibold">{formatPrice(PRODUCT.price)}</span>
          <span className="pb-1 text-sm text-muted-foreground line-through">
            {formatPrice(PRODUCT.compareAt)}
          </span>
          <span className="mb-1 rounded-full border border-border px-2 py-0.5 text-[10px] font-bold tracking-widest text-silver uppercase">
            -25%
          </span>
        </div>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          T-shirt noir coupe classique en coton lourd 240g. Logo ovale DSSY sérigraphié au centre de
          la poitrine, petit graphique globe/étoile sur la manche gauche.
        </p>

        <div className="mt-6 flex items-center gap-2 rounded-sm border border-border bg-surface px-4 py-3">
          <Flame className="h-4 w-4 shrink-0 text-foreground" strokeWidth={1.8} />
          <p className="text-xs tracking-wide text-silver">
            Stock faible —{" "}
            <span className="font-semibold text-foreground">
              plus que {PRODUCT.stock} en stock
            </span>
          </p>
        </div>

        {/* Tailles */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <span className="text-eyebrow">Taille</span>
            <button type="button" className="text-xs text-silver underline underline-offset-4">
              Guide des tailles
            </button>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {PRODUCT.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setError(false);
                }}
                className={cn(
                  "btn-press rounded-sm border py-3 text-sm font-medium",
                  size === s
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-silver hover:border-foreground hover:text-foreground",
                )}
              >
                {s}
              </button>
            ))}
          </div>
          {error && (
            <p className="mt-2 text-xs text-destructive">Sélectionnez une taille pour continuer.</p>
          )}
        </div>

        {/* Quantité + CTA */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="flex items-center justify-between rounded-full border border-border px-2 sm:w-36">
            <button
              type="button"
              aria-label="Diminuer la quantité"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="btn-press grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-sm font-semibold">{qty}</span>
            <button
              type="button"
              aria-label="Augmenter la quantité"
              onClick={() => setQty((q) => Math.min(PRODUCT.stock, q + 1))}
              className="btn-press grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="btn-press flex-1 rounded-full bg-primary py-4 text-xs font-bold tracking-[0.24em] text-primary-foreground uppercase hover:shadow-glow"
          >
            Ajouter au panier — {formatPrice(PRODUCT.price * qty)}
          </button>
        </div>

        <p className="mt-3 text-center text-xs text-muted-foreground sm:text-left">
          Livraison gratuite dès {formatPrice(PRODUCT.freeShippingFrom)} · Expédié sous 24h
        </p>

        {/* Réassurance */}
        <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-3">
          {[
            { Icon: ShieldCheck, label: "Paiement sécurisé" },
            { Icon: RotateCcw, label: "Retours 30 jours" },
            { Icon: Truck, label: "Livraison rapide" },
          ].map(({ Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-xs text-silver">
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
