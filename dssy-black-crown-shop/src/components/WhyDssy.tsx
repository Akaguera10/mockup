import { Layers, Ruler, Shirt } from "lucide-react";
import { Reveal } from "./Reveal";

const ARGUMENTS = [
  {
    Icon: Layers,
    title: "Coton lourd 240g",
    text: "Un jersey dense qui tient sa forme, ne transparaît pas et vieillit bien lavage après lavage.",
  },
  {
    Icon: Shirt,
    title: "Sérigraphie durable",
    text: "Encres haute densité appliquées à la main. Le logo ne craquelle pas et ne se décolore pas.",
  },
  {
    Icon: Ruler,
    title: "Coupe oversize premium",
    text: "Épaules tombantes, tombé droit, col renforcé. Pensée pour une silhouette street sans flotter.",
  },
];

export function WhyDssy() {
  return (
    <section id="pourquoi" className="scroll-mt-24 border-t border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="text-eyebrow">Pourquoi DSSY</p>
          <h2 className="font-display mt-3 max-w-xl text-4xl leading-tight sm:text-5xl">
            Un produit, fait correctement.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {ARGUMENTS.map((item, index) => (
            <Reveal key={item.title} delay={index * 100} className="bg-background p-8">
              <item.Icon className="h-6 w-6 text-foreground" strokeWidth={1.4} />
              <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
