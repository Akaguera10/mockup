import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { PRODUCT, formatPrice } from "@/lib/product";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { isOpen, close, lines, subtotal, setQuantity, remove } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const remaining = Math.max(0, PRODUCT.freeShippingFrom - subtotal);
  const progress = Math.min(100, (subtotal / PRODUCT.freeShippingFrom) * 100);

  return (
    <>
      <div
        onClick={close}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-label="Panier"
        aria-hidden={!isOpen}
        className={cn(
          "fixed top-0 right-0 z-[61] flex h-dvh w-full max-w-md flex-col border-l border-border bg-background transition-transform duration-400 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-sm font-semibold tracking-[0.24em] uppercase">Votre panier</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Fermer le panier"
            className="btn-press grid h-9 w-9 place-items-center rounded-full hover:bg-surface-2"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <ShoppingBag className="h-8 w-8 text-silver-dim" strokeWidth={1.2} />
            <p className="text-sm text-muted-foreground">Votre panier est vide.</p>
            <Link
              to="/produit"
              onClick={close}
              className="btn-press rounded-full bg-primary px-6 py-3 text-xs font-bold tracking-[0.2em] text-primary-foreground uppercase"
            >
              Découvrir le tee
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-border px-5 py-4">
              <p className="text-xs text-silver">
                {remaining > 0 ? (
                  <>
                    Plus que{" "}
                    <span className="font-semibold text-foreground">{formatPrice(remaining)}</span>{" "}
                    pour la livraison offerte
                  </>
                ) : (
                  <span className="font-semibold text-foreground">Livraison offerte débloquée</span>
                )}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface-2">
                <div
                  className="h-full rounded-full bg-foreground transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-4 py-5">
                  <div className="grid h-20 w-16 shrink-0 place-items-center rounded-sm border border-border bg-surface">
                    <span className="font-display text-xl">D</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{line.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">Taille {line.size}</p>
                      </div>
                      <p className="text-sm font-semibold">
                        {formatPrice(line.price * line.quantity)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border">
                        <button
                          type="button"
                          aria-label="Diminuer la quantité"
                          onClick={() => setQuantity(line.id, line.quantity - 1)}
                          className="btn-press grid h-8 w-8 place-items-center rounded-full hover:bg-surface-2"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm">{line.quantity}</span>
                        <button
                          type="button"
                          aria-label="Augmenter la quantité"
                          onClick={() => setQuantity(line.id, line.quantity + 1)}
                          className="btn-press grid h-8 w-8 place-items-center rounded-full hover:bg-surface-2"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        className="btn-press flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Retirer
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-5 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Sous-total</span>
                <span className="text-lg font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Taxes incluses. Livraison calculée au paiement.
              </p>
              <button
                type="button"
                className="btn-press mt-4 w-full rounded-full bg-primary py-4 text-xs font-bold tracking-[0.24em] text-primary-foreground uppercase hover:shadow-glow"
              >
                Passer commande
              </button>
              <button
                type="button"
                onClick={close}
                className="btn-press mt-2 w-full py-3 text-xs tracking-[0.18em] text-silver uppercase hover:text-foreground"
              >
                Continuer mes achats
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
