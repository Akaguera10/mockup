import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { SocialProof } from "@/components/SocialProof";
import { WhyDssy } from "@/components/WhyDssy";
import { Lookbook } from "@/components/Lookbook";
import { Faq } from "@/components/Faq";
import { Newsletter } from "@/components/Newsletter";
import { Reveal } from "@/components/Reveal";

const TITLE = "DSSY — Wear the Crown | Tee streetwear en édition limitée";
const DESCRIPTION =
  "DSSY Classic Tee : t-shirt noir coton lourd 240g, coupe oversize, sérigraphie durable. 45 €, édition limitée, livraison offerte dès 60 €.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <section id="produit" className="scroll-mt-24 border-t border-border py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <ProductBuyBox />
          </Reveal>
        </div>
      </section>
      <SocialProof />
      <WhyDssy />
      <Lookbook />
      <Faq />
      <Newsletter />
    </>
  );
}
