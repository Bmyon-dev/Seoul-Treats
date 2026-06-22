// Seoul Treats NG — product catalog
// Spice levels follow Samyang's own SHU-based rating system where applicable.
// 0 = not spicy, 1-5 = chili scale (5 = hottest)

export const CATEGORIES = {
  RAMEN: "Ramen & Noodles",
  SNACKS: "Snacks & Chips",
  SWEETS: "Sweets & Cookies",
  DRINKS: "Drinks & Dairy",
  ESSENTIALS: "Essentials",
};

export const PRODUCTS = [
  {
    id: "buldak-fried-noodles",
    name: "Samyang Buldak Fried Noodles",
    shortName: "Buldak Fried Noodles (Original)",
    category: CATEGORIES.RAMEN,
    price: 5500,
    image:
      "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=800&q=80",
    spiceLevel: 4,
    inStock: true,
    description:
      "The original fire noodle that started the global Buldak craze. Stir-fried, not soupy — every strand gets coated in a thick, sticky, intensely spicy sauce.",
    cookable: true,
    cookSlug: "buldak-fried-noodles",
  },
  {
    id: "buldak-cheese-ramen",
    name: "Samyang Buldak Cheese Ramen",
    shortName: "Buldak Cheese Ramen",
    category: CATEGORIES.RAMEN,
    price: 5500,
    image:
      "https://images.unsplash.com/photo-1626078436896-a410d49599c3?w=800&q=80",
    spiceLevel: 3,
    inStock: true,
    description:
      "Same fiery buldak base, softened with a savory cheese powder sachet. Noticeably milder than the original — a good entry point if you're spice-curious.",
    cookable: true,
    cookSlug: "buldak-cheese-ramen",
  },
  {
    id: "buldak-spicy-ramen",
    name: "Korean Buldak Spicy Ramen",
    shortName: "Buldak Spicy Ramen",
    category: CATEGORIES.RAMEN,
    price: 5500,
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800&q=80",
    spiceLevel: 5,
    inStock: true,
    description:
      "For the heat-seekers. The classic stir-fried buldak formula at full strength — have a drink (not water) standing by.",
    cookable: true,
    cookSlug: "buldak-fried-noodles",
  },
  {
    id: "indomie-cup-noodles",
    name: "Indomie Cup Noodles",
    shortName: "Indomie Cup Noodles",
    category: CATEGORIES.RAMEN,
    price: 5000,
    image:
      "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description:
      "Quick, familiar, no-fuss instant noodles in a cup. Just add hot water and you're done in minutes.",
    cookable: true,
    cookSlug: "indomie-cup",
  },
  {
    id: "po-li-seaweed",
    name: "PO-LI Seasoned Seaweed",
    shortName: "PO-LI Seasoned Seaweed",
    category: CATEGORIES.SNACKS,
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1583224964978-2257b960c3d6?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description:
      "Crisp, lightly salted roasted seaweed sheets. A snack on its own, or crumble it over rice and ramen.",
  },
  {
    id: "honey-butter-chips",
    name: "Honey Butter Potato Chips",
    shortName: "Honey Butter Potato Chips",
    category: CATEGORIES.SNACKS,
    price: 6000,
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description:
      "The chip that became a Korean snack-aisle legend. Sweet, buttery, and addictive.",
  },
  {
    id: "korean-lays",
    name: "Korean Lays Chips",
    shortName: "Korean Lays Chips",
    category: CATEGORIES.SNACKS,
    price: 3000,
    image:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "Korean-market Lays in flavors you won't find on a regular shelf.",
  },
  {
    id: "korean-pringles",
    name: "Korean Pringles",
    shortName: "Korean Pringles",
    category: CATEGORIES.SNACKS,
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1621447504864-d8686f12c84a?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "The familiar stack, in Korean-exclusive flavors.",
  },
  {
    id: "doritos-chips",
    name: "Doritos Chips",
    shortName: "Doritos Chips",
    category: CATEGORIES.SNACKS,
    price: 3000,
    image:
      "https://images.unsplash.com/photo-1600952841320-db92ec4047ca?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "Bold, crunchy, classic Doritos.",
  },
  {
    id: "original-burger",
    name: "Original Burger (Biscuit)",
    shortName: "Original Burger Biscuit",
    category: CATEGORIES.SNACKS,
    price: 650,
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "A light, affordable everyday biscuit snack.",
  },
  {
    id: "milo-cube",
    name: "Milo Cube",
    shortName: "Milo Cube",
    category: CATEGORIES.SWEETS,
    price: 5500,
    image:
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "Chewy, chocolatey Milo in convenient cube form.",
  },
  {
    id: "franzzi-matcha-cookies",
    name: "Franzzi Matcha Cookies",
    shortName: "Franzzi Matcha Cookies",
    category: CATEGORIES.SWEETS,
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583a?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "Crisp wafer cookies with a real matcha bite — not just green coloring.",
  },
  {
    id: "haribo-korean-gummies",
    name: "Haribo Korean Gummies",
    shortName: "Haribo Korean Gummies",
    category: CATEGORIES.SWEETS,
    price: 5000,
    image:
      "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "Fruity, chewy Haribo gummies from the Korean line-up.",
  },
  {
    id: "butter-shortbread",
    name: "Butter Short Bread",
    shortName: "Butter Short Bread",
    category: CATEGORIES.SWEETS,
    price: 5000,
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "Rich, crumbly, classic butter shortbread biscuits.",
  },
  {
    id: "oat-milk-choco",
    name: "Oat Milk Choco",
    shortName: "Oat Milk Choco",
    category: CATEGORIES.DRINKS,
    price: 500,
    image:
      "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "A small, sweet chocolate-oat milk drink — easy on the pocket.",
  },
  {
    id: "bobo-drink",
    name: "Bobo Drink",
    shortName: "Bobo Drink",
    category: CATEGORIES.DRINKS,
    price: 800,
    image:
      "https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "A light, refreshing everyday drink.",
  },
  {
    id: "condensed-milk-sachet",
    name: "Mini Sachet Condensed Milk",
    shortName: "Condensed Milk (Mini Sachet)",
    category: CATEGORIES.ESSENTIALS,
    price: 900,
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "Sweet condensed milk in a small, single-use sachet — great with tea, bread, or ramen.",
  },
  {
    id: "disposable-chopsticks",
    name: "Non-Reusable Chopsticks",
    shortName: "Disposable Chopsticks",
    category: CATEGORIES.ESSENTIALS,
    price: 1000,
    image:
      "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&q=80",
    spiceLevel: 0,
    inStock: true,
    description: "Clean, single-use chopsticks — the easiest way to eat your ramen properly.",
  },
];

export const getProductById = (id) => PRODUCTS.find((p) => p.id === id);

export const getProductsByCategory = () => {
  const grouped = {};
  Object.values(CATEGORIES).forEach((cat) => (grouped[cat] = []));
  PRODUCTS.forEach((p) => grouped[p.category].push(p));
  return grouped;
};
