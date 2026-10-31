/**
 * Varso House — Site Content & Data Structure
 * Dumas, Surat, India
 */

export interface DishItem {
  id: string;
  number: string;
  edition: string;
  name: string;
  ingredients: string;
  image: string;
  width: number;
  height: number;
}

export interface DiningCallout {
  index: string;
  title: string;
  description: string;
}

export interface OccasionType {
  name: string;
  slug: string;
  index: string;
  image: string;
  tagline: string;
}

export interface GalleryItem {
  id: string;
  type: "image" | "breathing";
  image?: string;
  alt?: string;
  title?: string;
  meta?: string;
  width?: number;
  height?: number;
  spanClass: string;
}

export const DINING_CALLOUTS: DiningCallout[] = [
  {
    index: "01",
    title: "All-vegetarian menu",
    description: "An uncompromising culinary vision where plant and dairy craft are elevated to fine dining poise.",
  },
  {
    index: "02",
    title: "A2-milk paneer",
    description: "Preservative-free artisanal cheese churned fresh from native Gir cow milk on regional family-run farms.",
  },
  {
    index: "03",
    title: "Regional Indian inspirations, reimagined",
    description: "Kashmiri slow-simmers, Rajasthani smokiness, and subtle global nuance layered with balance.",
  },
  {
    index: "04",
    title: "Jain variants available for select dishes",
    description: "Thoughtfully crafted preparations respecting dietary traditions with full texture and flavor integrity.",
  },
];

export const SIGNATURE_DISHES: DishItem[] = [
  {
    id: "mushrooms",
    number: "01",
    edition: "Appetizer",
    name: "Confit Tomato Bowl",
    ingredients: "Tandoori mushrooms · cheese fondue · minced mushroom stuffing",
    image: "/images/dish1.png",
    width: 1200,
    height: 896,
  },
  {
    id: "nadru",
    number: "02",
    edition: "Kashmir Edition",
    name: "Jackfruit Tacos",
    ingredients: "Crisp lotus stem patties · saffron sheermal · smoked walnut chutney",
    image: "/images/dish2.png",
    width: 1200,
    height: 896,
  },
  {
    id: "artichoke",
    number: "03",
    edition: "Tandoor Special",
    name: "Panir Terrine Pepper Makhni Gravy",
    ingredients: "Charred artichoke hearts · spiced marinade · roasted garlic aioli",
    image: "/images/dish3.png",
    width: 1200,
    height: 896,
  },
  {
    id: "burrata",
    number: "04",
    edition: "Heritage & Craft",
    name: "Mashroom Galouti Kebab",
    ingredients: "Creamy artisanal burrata · slow-cooked winter mustard greens · makki crisp",
    image: "/images/dish4.png",
    width: 1200,
    height: 896,
  },
  {
    id: "gnocchi",
    number: "05",
    edition: "Global Contemporary",
    name: "Burrata Cheese Saag",
    ingredients: "Handcrafted potato gnocchi · black truffle cream · toasted pine nuts · aged parmesan",
    image: "/images/dish5.png",
    width: 1200,
    height: 896,
  },
  {
    id: "tres-leches",
    number: "06",
    edition: "Confection",
    name: "Raw Mango & Papaya Salad",
    ingredients: "South Indian chicory filter coffee sponge · three milks · mascarpone foam · cocoa nibs",
    image: "/images/dish6.png",
    width: 1024,
    height: 1024,
  },
];

export const OCCASIONS: OccasionType[] = [
  {
    name: "Private dinners",
    slug: "private-dinners",
    index: "01",
    image: "/images/celebrations/private-dinners.jpg",
    tagline: "Candlelit courtyard & intimate parlour tables",
  },
  {
    name: "Intimate weddings",
    slug: "intimate-weddings",
    index: "02",
    image: "/images/celebrations/intimate-weddings.jpg",
    tagline: "Floral veranda arches & timeless ceremony settings",
  },
  {
    name: "Family celebrations",
    slug: "family-celebrations",
    index: "03",
    image: "/images/celebrations/family-celebrations.jpg",
    tagline: "Generous gatherings & multi-generational feasts",
  },
  {
    name: "Curated events",
    slug: "curated-events",
    index: "04",
    image: "/images/celebrations/curated-events.jpg",
    tagline: "Live musical evenings & artful salon gatherings",
  },
  {
    name: "Large group dining",
    slug: "large-group-dining",
    index: "05",
    image: "/images/celebrations/large-group-dining.jpg",
    tagline: "Banqueting halls & long communal tables",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "exterior",
    type: "image",
    image: "/images/house-exterior.jpg",
    alt: "Varso House architectural exterior with lit veranda arched colonnades at dusk",
    title: "The Main House",
    meta: "Dusk Exterior · Dumas",
    width: 1376,
    height: 768,
    spanClass: "lg:col-span-8 aspect-[16/9]",
  },
  {
    id: "table",
    type: "image",
    image: "/images/welcome-table.jpg",
    alt: "Quietly set dining table with handcrafted ceramics, linen napkin and sunlight",
    title: "Afternoon light",
    meta: "The Sunlit Parlour",
    width: 896,
    height: 1200,
    spanClass: "lg:col-span-4 aspect-[3/4]",
  },
  {
    id: "spices",
    type: "image",
    image: "/images/dining-ingredients.jpg",
    alt: "Parchment and aged brass spoon with pure Kashmiri saffron strands and green cardamom",
    title: "The Cellar & Spices",
    meta: "Heritage Sourcing",
    width: 1024,
    height: 1024,
    spanClass: "lg:col-span-4 aspect-square",
  },
  {
    id: "breathing-tile",
    type: "breathing",
    spanClass: "lg:col-span-4 aspect-square",
  },
  {
    id: "parlour",
    type: "image",
    image: "/images/celebrations.jpg",
    alt: "Dining room with arched windows, ambient candlelight and table settings",
    title: "Late dinners",
    meta: "Arched Window Parlour",
    width: 1376,
    height: 768,
    spanClass: "lg:col-span-4 aspect-square",
  },
  {
    id: "celebration",
    type: "image",
    image: "/images/celebration-event.jpg",
    alt: "Intimate evening celebration in the courtyard of Varso House",
    title: "Celebrations",
    meta: "Courtyard Evenings",
    width: 1376,
    height: 768,
    spanClass: "lg:col-span-7 aspect-[16/10]",
  },
  {
    id: "plated",
    type: "image",
    image: "/images/dining-main-dish.jpg",
    alt: "Artisanal seared A2 Gir cow paneer with saffron emulsion on dark stoneware",
    title: "At the table",
    meta: "Progressive Culinary Craft",
    width: 1200,
    height: 896,
    spanClass: "lg:col-span-5 aspect-[16/10]",
  },
];
