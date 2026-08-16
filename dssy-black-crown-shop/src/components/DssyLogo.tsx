interface DssyLogoProps {
  className?: string;
  title?: string;
}

/**
 * Logo DSSY : ovale blanc, contour gris, couronne stylisée,
 * lettrage blackletter noir.
 */
export function DssyLogo({ className, title = "DSSY" }: DssyLogoProps) {
  return (
    <svg
      viewBox="0 0 200 110"
      role="img"
      aria-label={title}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <ellipse
        cx="100"
        cy="55"
        rx="96"
        ry="51"
        fill="#ffffff"
        stroke="#8a8a8a"
        strokeWidth="3"
      />
      <ellipse
        cx="100"
        cy="55"
        rx="88"
        ry="44"
        fill="none"
        stroke="#c9c9c9"
        strokeWidth="1.2"
      />
      {/* Couronne */}
      <g fill="#0a0a0a">
        <path d="M70 34 L78 20 L86 31 L100 15 L114 31 L122 20 L130 34 Z" />
        <rect x="70" y="35.5" width="60" height="4.5" rx="1.4" />
        <circle cx="78" cy="17" r="2.6" />
        <circle cx="100" cy="11.5" r="3" />
        <circle cx="122" cy="17" r="2.6" />
      </g>
      <text
        x="100"
        y="82"
        textAnchor="middle"
        fill="#0a0a0a"
        fontFamily='"UnifrakturCook", "UnifrakturMaguntia", serif'
        fontSize="46"
        letterSpacing="1"
      >
        DSSY
      </text>
    </svg>
  );
}

/** Version compacte pour les overlays sur le produit. */
export function DssyMark({ className }: { className?: string }) {
  return <DssyLogo className={className} title="DSSY" />;
}
