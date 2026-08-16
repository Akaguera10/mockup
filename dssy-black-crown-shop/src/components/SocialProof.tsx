import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const REVIEWS = [
  {
    name: "Léa M.",
    city: "Paris",
    text: "La qualité du coton est dingue pour le prix. Le tee ne se déforme pas au lavage et le logo est nickel.",
  },
  {
    name: "Yanis B.",
    city: "Lyon",
    text: "Coupe oversize parfaite, ni trop large ni trop courte. Je l'ai porté trois fois cette semaine.",
  },
  {
    name: "Sarah K.",
    city: "Bruxelles",
    text: "Reçu en 48h, emballage soigné. Le détail globe sur la manche fait toute la différence.",
  },
  {
    name: "Théo R.",
    city: "Marseille",
    text: "Enfin un noir vraiment noir. J'ai pris une XL, ça tombe exactement comme sur les photos.",
  },
];

export function SocialProof() {
  return (
    <section className="border-t border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-eyebrow">Ils portent la couronne</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-foreground text-foreground" />
              ))}
            </div>
            <span className="font-display text-3xl">4,9/5</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Basé sur 842 avis clients vérifiés</p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((review, index) => (
            <Reveal
              as="li"
              key={review.name}
              delay={index * 80}
              className="flex flex-col rounded-sm border border-border bg-surface p-6"
            >
              <div className="flex" aria-label="5 étoiles sur 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-foreground text-foreground" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-silver">« {review.text} »</p>
              <p className="mt-5 text-xs tracking-widest text-muted-foreground uppercase">
                {review.name} — {review.city}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
