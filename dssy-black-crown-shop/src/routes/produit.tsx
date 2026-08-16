import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { SocialProof } from "@/components/SocialProof";
import { WhyDssy } from "@/components/WhyDssy";
import { Faq } from "@/components/Faq";
import { Newsletter } from "@/components/Newsletter";

const TITLE = "DSSY Classic Tee — 45 € | T-shirt noir oversize DSSY";
const DESCRIPTION =
  "Achetez le DSSY Classic Tee : coton lourd 240g, logo ovale sérigraphié, graphique globe sur la manche. Tailles S à XXL, retours 30 jours.";

export const Route = createFileRoute("/produit")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  return (
    <>
      <nav aria-label="Fil d'ariane" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <ol className="flex gap-2 text-xs tracking-widest text-muted-foreground uppercase">
          <li>
            <Link to="/" className="hover:text-foreground">
              Accueil
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-silver">DSSY Classic Tee</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <h1 className="sr-only">DSSY Classic Tee — t-shirt noir oversize</h1>
        <ProductBuyBox eager />
      </section>

      <WhyDssy />
      <SocialProof />
      <Faq />
      <Newsletter />
    </>
  );
}
