export const PRODUCT = {
  id: "dssy-classic-tee",
  name: "DSSY Classic Tee",
  price: 45,
  compareAt: 60,
  sizes: ["S", "M", "L", "XL", "XXL"] as const,
  stock: 12,
  freeShippingFrom: 60,
};

export type Size = (typeof PRODUCT.sizes)[number];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
