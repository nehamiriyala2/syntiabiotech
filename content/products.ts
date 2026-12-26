import data from './products.json';

// [id (the #anchor on the Products page), name]; the name also gives the category page its address
export const PRODUCT_CATEGORIES = [
  ['kitchen', 'Kitchen Care'], ['floor', 'Floor Care'], ['fabric', 'Fabric Care'], ['washroom', 'Washroom Care'],
  ['glass', 'Optic Care'], ['personal', 'Personal Care'], ['produce', 'Produce Care'],
] as const;

export type Product = (typeof data)[number];
export const PRODUCTS: Product[] = data;
export const categoryName = (id: string) => PRODUCT_CATEGORIES.find((c) => c[0] === id)?.[1] ?? '';
export const categorySlug = (id: string) => categoryName(id).toLowerCase().replace(/ /g, '-');
export const categoryHref = (id: string) => `/products/${categorySlug(id)}/`;
