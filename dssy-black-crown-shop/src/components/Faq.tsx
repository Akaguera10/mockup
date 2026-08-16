import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";

const FAQ_ITEMS = [
  {
    q: "Quels sont les délais de livraison ?",
    a: "Expédition sous 24h ouvrées. Comptez 2 à 3 jours en France métropolitaine et 3 à 5 jours en Europe. Livraison offerte dès 60 € d'achat, suivi inclus.",
  },
  {
    q: "Comment choisir ma taille ?",
    a: "La coupe est oversize : prenez votre taille habituelle pour un tombé street, ou une taille en dessous pour un fit plus ajusté. Tailles disponibles du S au XXL.",
  },
  {
    q: "Puis-je retourner ma commande ?",
    a: "Oui, vous disposez de 30 jours après réception pour retourner un article non porté, dans son emballage d'origine. Remboursement sous 5 jours ouvrés après réception du colis.",
  },
  {
    q: "Quelle est la matière ?",
    a: "100 % coton peigné 240g/m², jersey dense pré-rétréci. Lavage à 30°, séchage à l'air libre pour préserver la sérigraphie.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-border py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="text-eyebrow">FAQ</p>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl">Questions fréquentes</h2>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Une autre question ? Écrivez-nous, on répond en moins de 24h.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item) => (
              <AccordionItem key={item.q} value={item.q} className="border-border">
                <AccordionTrigger className="text-left text-base hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
