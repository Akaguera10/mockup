export function AnnouncementBar() {
  const items = [
    "LIVRAISON GRATUITE DÈS 60€",
    "ÉDITION LIMITÉE",
    "NOUVEAU DROP",
    "RETOURS 30 JOURS",
  ];
  const strip = [...items, ...items, ...items, ...items];

  return (
    <div className="overflow-hidden border-b border-border bg-foreground py-2 text-background">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {strip.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-8 text-[0.65rem] font-semibold tracking-[0.28em]"
          >
            {item}
            <span aria-hidden="true">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
