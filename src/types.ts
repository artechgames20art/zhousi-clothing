export type ColorOption = {
  name: string | null;
  hex: string;
};

export type Product = {
  id: number;
  name: string;
  sku: string;
  price: number;
  fabric: string;
  weight: number | null;
  category: string;
  categoryLabel: string;
  colors: ColorOption[];
  colorCount: number;
  image: string;
  swatchImage: string;
  sizeChartImage: string;
  sheetImage: string;
};

export type CategoryKey = 'All' | 'T-Shirt' | 'Sweatshirt' | 'Hoodie' | 'Jacket' | 'Joggers';

export const CATEGORIES: CategoryKey[] = ['All', 'T-Shirt', 'Sweatshirt', 'Hoodie', 'Jacket', 'Joggers'];

export const CATEGORY_LABEL: Record<CategoryKey, string> = {
  All: 'All Products',
  'T-Shirt': 'T-Shirts',
  Sweatshirt: 'Sweatshirts',
  Hoodie: 'Hoodies',
  Jacket: 'Jackets',
  Joggers: 'Joggers',
};
