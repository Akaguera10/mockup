import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";
import look4 from "@/assets/look-4.jpg";
import { Reveal } from "./Reveal";

const LOOKS = [
  { src: look1, alt: "Lookbook DSSY — portrait de nuit en tee noir" },
  { src: look2, alt: "Lookbook DSSY — vue de dos sur un toit la nuit" },
  { src: look3, alt: "Lookbook DSSY — duo en tee noir oversize" },
  { src: look4, alt: "Lookbook DSSY — détail col et chaîne argent" },
];

export function Lookbook() {
  return (
    <section id="lookbook" className="scroll-mt-24 border-t border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-eyebrow">Lookbook</p>
            <h2 className="font-display mt-3 text-4xl sm:text-5xl">Dans la rue</h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Shooté de nuit, porté au quotidien. Tag @dssy pour apparaître ici.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {LOOKS.map((look, index) => (
            <Reveal
              key={look.alt}
              delay={index * 80}
              className="group overflow-hidden rounded-sm border border-border bg-surface"
            >
              <img
                src={look.src}
                alt={look.alt}
                width={900}
                height={1100}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
