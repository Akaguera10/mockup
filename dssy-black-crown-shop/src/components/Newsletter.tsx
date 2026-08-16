import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "./Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="border-t border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-sm border border-border bg-surface px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.10),transparent_65%)]"
          />
          <div className="relative">
            <p className="text-eyebrow">-10% sur ta première commande</p>
            <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl leading-tight sm:text-5xl">
              Rejoins la liste. Accède aux drops en avant-première.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
              Code promo envoyé instantanément. Pas de spam, désinscription en un clic.
            </p>

            {done ? (
              <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm">
                <Check className="h-4 w-4" /> Merci — votre code arrive par e-mail.
              </p>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (email.trim()) setDone(true);
                }}
                className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Adresse e-mail
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="votre@email.com"
                  className="flex-1 rounded-full border border-input bg-background px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-press rounded-full bg-primary px-7 py-4 text-xs font-bold tracking-[0.22em] text-primary-foreground uppercase hover:shadow-glow"
                >
                  Obtenir -10%
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
