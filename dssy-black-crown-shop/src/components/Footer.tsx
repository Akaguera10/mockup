import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Youtube } from "lucide-react";
import { DssyLogo } from "./DssyLogo";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <DssyLogo className="h-12 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            DSSY — vêtements en édition limitée, fabriqués en petites séries. Porte la couronne.
          </p>
          <div className="mt-6 flex gap-2">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#contact"
                aria-label="Réseau social DSSY"
                className="btn-press grid h-10 w-10 place-items-center rounded-full border border-border text-silver hover:border-foreground hover:text-foreground"
              >
                <Icon className="h-4 w-4" strokeWidth={1.6} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol
          title="Boutique"
          links={[
            { label: "DSSY Classic Tee", to: "/produit" },
            { label: "Guide des tailles", to: "/produit" },
          ]}
        />
        <FooterCol
          title="Aide"
          links={[
            { label: "Livraison", to: "/", hash: "faq" },
            { label: "Retours", to: "/", hash: "faq" },
            { label: "FAQ", to: "/", hash: "faq" },
          ]}
        />
        <FooterCol
          title="Marque"
          links={[
            { label: "Pourquoi DSSY", to: "/", hash: "pourquoi" },
            { label: "Lookbook", to: "/", hash: "lookbook" },
          ]}
        />
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} DSSY. Tous droits réservés.</p>
          <p>Mentions légales · CGV · Politique de confidentialité</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: "/" | "/produit"; hash?: string }[];
}) {
  return (
    <div>
      <h3 className="text-eyebrow">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              hash={link.hash}
              className="text-sm text-silver transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
