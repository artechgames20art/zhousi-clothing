export type Product = {
  page: number;
  name: string;
  sku: string;
  price: number | null;
  material: string;
};

export type Category = 'All' | 'T-Shirt' | 'Sweatshirt' | 'Hoodie' | 'Jacket' | 'Joggers';

export function categorize(product: Product): Category {
  const n = product.name.toLowerCase();
  if (n.includes('jogger')) return 'Joggers';
  if (n.includes('hooded jacket') || n.includes('zipper fleece jacket') || n.includes('hooded sweatshirt jacket')) return 'Jacket';
  if (n.includes('hoodie')) return 'Hoodie';
  if (n.includes('sweatshirt')) return 'Sweatshirt';
  return 'T-Shirt';
}

export const CATEGORIES: Category[] = ['All', 'T-Shirt', 'Sweatshirt', 'Hoodie', 'Jacket', 'Joggers'];
