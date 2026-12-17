export const BUSINESS = {
  name: 'Crave Cabin',
  type: 'Fast food, casual dining',
  rating: '4.4',
  reviewCount: 40,
  priceRange: 'Rs 200-400 per person',
  hoursStatus: 'Open today',
  closesAt: '11:30 PM',
  address:
    'MM Valley Road, Shop No 23, Central Empire, Moulana Azad Road, opposite MM Valley Kabrastan, Mumbra, Thane, Maharashtra 400612',
  shortAddress: 'Shop No 23, Central Empire, Moulana Azad Road, Mumbra',
  phoneDisplay: '091222 34440',
  phoneHref: 'tel:+919122234440',
  whatsappHref: 'https://wa.me/919122234440',
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=MM+Valley+Road+Shop+No+23+Central+Empire+Moulana+Azad+Road+Mumbra+Thane+Maharashtra+400612',
  googleReviewsHref:
    'https://www.google.com/maps/search/?api=1&query=Crave+Cabin+MM+Valley+Road+Mumbra+Thane+400612',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_table_spread_1797513051721.jpg',
  galleryInterior: '/src/assets/images/gallery_cabin_interior_1797513055369.jpg',
  galleryFriends: '/src/assets/images/gallery_friends_sharing_1797513055216.jpg',
  galleryDessert: '/src/assets/images/gallery_chocolate_dessert_1797513055543.jpg',
  menuBurgerFries: '/src/assets/images/menu_burger_fries_1797513054973.jpg',
  menuCraftMocktails: '/src/assets/images/menu_craft_mocktails_1797513056936.jpg',
} as const;

export type MenuCategory =
  | 'Starters'
  | 'Burgers and Sandwiches'
  | 'Mains'
  | 'Drinks'
  | 'Desserts';

export type DishArtType =
  | 'loaded-fries'
  | 'crispy-paneer'
  | 'peri-wings'
  | 'club-sandwich'
  | 'veggie-burger'
  | 'peri-wrap'
  | 'grill-platter'
  | 'creamy-pasta'
  | 'masala-lemonade'
  | 'cold-coffee'
  | 'skillet-brownie'
  | 'caramel-custard'
  | 'choco-sundae';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: string;
  isVeg: boolean;
  image?: string;
  artType?: DishArtType;
  alt: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Burgers and Sandwiches',
  'Mains',
  'Drinks',
  'Desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'loaded-cheese-fries',
    category: 'Starters',
    name: 'Loaded Herb & Cheese Fries',
    description: 'Crispy skin-on fries tossed with roasted garlic seasoning, cheddar drizzle, and scallions.',
    price: 'Rs 180',
    isVeg: true,
    artType: 'loaded-fries',
    alt: 'Loaded Herb and Cheese Fries',
  },
  {
    id: 'crispy-paneer-bites',
    category: 'Starters',
    name: 'Crispy Spiced Paneer Bites',
    description: 'Golden panko-crusted cottage cheese cubes served with smoky house dip.',
    price: 'Rs 220',
    isVeg: true,
    artType: 'crispy-paneer',
    alt: 'Crispy Spiced Paneer Bites',
  },
  {
    id: 'smoky-peri-wings',
    category: 'Starters',
    name: 'Charred Peri-Peri Wings',
    description: 'Juicy flame-glazed chicken wings finished with mild citrus-herb butter.',
    price: 'Rs 240',
    isVeg: false,
    artType: 'peri-wings',
    alt: 'Charred Peri-Peri Wings',
  },

  // Burgers and Sandwiches
  {
    id: 'double-crispy-burger',
    category: 'Burgers and Sandwiches',
    name: 'Double Crispy Crunch Burger',
    description: 'Toasted sesame brioche stacked with twin crispy patties, melted cheddar, and seasoned fries.',
    price: 'Rs 280',
    isVeg: false,
    image: IMAGES.menuBurgerFries,
    alt: 'Double crispy burger on sesame brioche bun served with golden seasoned fries and dips',
  },
  {
    id: 'cabin-veg-club',
    category: 'Burgers and Sandwiches',
    name: 'Toasted Garden Club Sandwich',
    description: 'Triple-layered grilled sourdough with roasted peppers, herb mayo, and crisp greens.',
    price: 'Rs 210',
    isVeg: true,
    artType: 'club-sandwich',
    alt: 'Toasted Garden Club Sandwich',
  },
  {
    id: 'herb-patty-burger',
    category: 'Burgers and Sandwiches',
    name: 'Smoky Aloo & Herb Burger',
    description: 'Crisp spiced vegetable patty with caramelized onions, lettuce, and tangy relish.',
    price: 'Rs 190',
    isVeg: true,
    artType: 'veggie-burger',
    alt: 'Smoky Aloo and Herb Burger',
  },

  // Mains
  {
    id: 'grilled-peri-wrap',
    category: 'Mains',
    name: 'Chargrilled Peri-Peri Wrap Platter',
    description: 'Warm toasted flatbread wrap filled with grilled chicken, slaw, and side salad.',
    price: 'Rs 270',
    isVeg: false,
    artType: 'peri-wrap',
    alt: 'Chargrilled Peri-Peri Wrap Platter',
  },
  {
    id: 'herb-rice-grill-bowl',
    category: 'Mains',
    name: 'Sizzling Herb Rice & Grill Bowl',
    description: 'Buttered herb rice paired with seared vegetables, smoky paneer, and pepper sauce.',
    price: 'Rs 320',
    isVeg: true,
    artType: 'grill-platter',
    alt: 'Sizzling Herb Rice and Grill Bowl',
  },
  {
    id: 'creamy-garlic-pasta',
    category: 'Mains',
    name: 'Creamy Roasted Garlic Penne',
    description: 'Al dente pasta folded into slow-simmered cream sauce with sweet corn and basil.',
    price: 'Rs 290',
    isVeg: true,
    artType: 'creamy-pasta',
    alt: 'Creamy Roasted Garlic Penne',
  },

  // Drinks
  {
    id: 'craft-citrus-coolers',
    category: 'Drinks',
    name: 'Mint Lime & Blood Orange Coolers',
    description: 'Hand-muddled mint lime fizz and chilled citrus passionfruit spritz over crushed ice.',
    price: 'Rs 140',
    isVeg: true,
    image: IMAGES.menuCraftMocktails,
    alt: 'Two chilled artisan mocktails in ribbed glasses with fresh mint and citrus slices',
  },
  {
    id: 'spiced-masala-lemonade',
    category: 'Drinks',
    name: 'House Masala Shikanji',
    description: 'Fresh-pressed lime cooler balanced with roasted cumin and black salt.',
    price: 'Rs 110',
    isVeg: true,
    artType: 'masala-lemonade',
    alt: 'House Masala Shikanji',
  },
  {
    id: 'classic-cold-coffee',
    category: 'Drinks',
    name: 'Velvet Cold Coffee',
    description: 'Slow-blended espresso shaken with chilled milk and dark cocoa dusting.',
    price: 'Rs 160',
    isVeg: true,
    artType: 'cold-coffee',
    alt: 'Velvet Cold Coffee',
  },

  // Desserts
  {
    id: 'warm-skillet-brownie',
    category: 'Desserts',
    name: 'Warm Skillet Brownie',
    description: 'Rich baked chocolate brownie topped with vanilla scoop and toasted nuts.',
    price: 'Rs 220',
    isVeg: true,
    artType: 'skillet-brownie',
    alt: 'Warm Skillet Brownie',
  },
  {
    id: 'classic-caramel-custard',
    category: 'Desserts',
    name: 'Silky Caramel Custard',
    description: 'Chilled baked vanilla custard finished with amber burnt-sugar glaze.',
    price: 'Rs 170',
    isVeg: true,
    artType: 'caramel-custard',
    alt: 'Silky Caramel Custard',
  },
  {
    id: 'hazelnut-choco-sundae',
    category: 'Desserts',
    name: 'Roasted Nut Fudge Sundae',
    description: 'Two scoops of creamy vanilla layered with warm fudge and crisp wafer.',
    price: 'Rs 190',
    isVeg: true,
    artType: 'choco-sundae',
    alt: 'Roasted Nut Fudge Sundae',
  },
];
