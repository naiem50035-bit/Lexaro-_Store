export type ClothingSize = 'S' | 'M' | 'L' | 'XL';

export const CLOTHING_SIZES: ClothingSize[] = ['S', 'M', 'L', 'XL'];

export const CATEGORIES = ['All', 'Tops', 'Outerwear', 'Shirts', 'Denim'] as const;

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  shortNote: string;
  description: string;
  specs: string;
  image: string;
  sizes: ClothingSize[];
  featured?: boolean;
}

export const HERO_IMAGE_URL =
  '/src/assets/images/hero_everyday_clothing_1796221758215.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'cotton-tee',
    name: 'Heavyweight Cotton Tee',
    category: 'Tops',
    price: 32,
    shortNote: '240 gsm organic combed cotton · Relaxed everyday fit.',
    description:
      'Cut from breathable 240 gsm organic combed cotton jersey with a structured ribbed collar that keeps its shape wash after wash.',
    specs: '100% Organic Cotton · 240 gsm · Pre-shrunk relaxed fit',
    image: '/src/assets/images/clothing_cotton_tee_1796221758875.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'fleece-hoodie',
    name: 'Forest Fleece Hoodie',
    category: 'Outerwear',
    price: 68,
    shortNote: '400 gsm brushed cotton fleece in deep forest pine.',
    description:
      'Warm heavyweight fleece pullover featuring a double-lined hood, clean kangaroo pocket, and sturdy ribbed cuffs for crisp cooler days.',
    specs: '100% Cotton Brushed Fleece · 400 gsm · Garment washed',
    image: '/src/assets/images/clothing_fleece_hoodie_1796221758784.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'linen-overshirt',
    name: 'Washed Linen Overshirt',
    category: 'Shirts',
    price: 58,
    shortNote: 'Breathable European flax linen · Charcoal stone wash.',
    description:
      'Effortless button-down overshirt woven from washed flax linen that softens with every wear. Layer it over a tee or wear it solo.',
    specs: '100% European Linen · Dual chest pockets · Relaxed cut',
    image: '/src/assets/images/clothing_linen_shirt_1796221758878.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'selvedge-denim',
    name: 'Straight Indigo Denim',
    category: 'Denim',
    price: 84,
    shortNote: '13.5 oz dark indigo cotton twill · Classic straight leg.',
    description:
      'Clean straight-leg denim woven from durable 13.5 oz ring-spun cotton with classic copper rivets and zero heavy distressing.',
    specs: '13.5 oz 100% Cotton Denim · Mid-rise straight fit · Sanforized',
    image: '/src/assets/images/clothing_selvedge_denim_1796221759755.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
  },
  {
    id: 'longsleeve-tee',
    name: 'Charcoal Long-Sleeve Tee',
    category: 'Tops',
    price: 42,
    shortNote: '260 gsm matte black organic jersey · Ribbed cuffs.',
    description:
      'Substantial long-sleeve crewneck knitted from tightly spun organic cotton for crisp drape on its own or layered beneath an overshirt.',
    specs: '100% Organic Cotton · 260 gsm · Ribbed cuff finish',
    image: '/src/assets/images/clothing_longsleeve_tee_1796222259195.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'merino-sweater',
    name: 'Oatmeal Merino Knit',
    category: 'Outerwear',
    price: 96,
    shortNote: 'Extra-fine 19.5 micron merino wool · Featherlight warmth.',
    description:
      'Fine-gauge crewneck knit spun from responsibly sourced Australian merino wool in a versatile heather oatmeal shade that breathes naturally.',
    specs: '100% Extra-Fine Merino Wool · 12-gauge knit · Hand wash cold',
    image: '/src/assets/images/clothing_merino_sweater_1796222259859.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'oxford-shirt',
    name: 'Brushed Oxford Shirt',
    category: 'Shirts',
    price: 64,
    shortNote: 'Soft-washed slate cotton oxford · Button-down collar.',
    description:
      'Tailored everyday button-down crafted from lightly brushed cotton oxford cloth with mother-of-pearl style buttons and a clean single chest pocket.',
    specs: '100% Combed Cotton Oxford · Button-down collar · Tailored regular fit',
    image: '/src/assets/images/clothing_oxford_shirt_1796222259854.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'black-denim',
    name: 'Washed Black Denim',
    category: 'Denim',
    price: 88,
    shortNote: '14 oz washed charcoal-black denim · Straight profile.',
    description:
      'Heavyweight charcoal-black cotton denim gently stone-washed for subtle character and comfortable break-in from the very first wear.',
    specs: '14 oz 100% Cotton Denim · Matte antique rivets · Straight leg',
    image: '/src/assets/images/clothing_black_denim_1796222260747.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
  },
];
