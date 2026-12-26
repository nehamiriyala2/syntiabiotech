import data from './products.json';

// [id (also the #anchor on the Products page), name]
export const PRODUCT_CATEGORIES = [
  ['kitchen', 'Kitchen Care'], ['floor', 'Floor Care'], ['fabric', 'Fabric Care'], ['washroom', 'Washroom Care'],
  ['glass', 'Optic Care'], ['personal', 'Personal Care'], ['produce', 'Produce Care'],
] as const;

export type Product = (typeof data)[number];
export const PRODUCTS: Product[] = data;
export const categoryName = (id: string) => PRODUCT_CATEGORIES.find((c) => c[0] === id)?.[1] ?? '';
