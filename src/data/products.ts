import { Product } from '@/types/product';
import productWax from '@/assets/product-wax.jpg';
import productBrush from '@/assets/product-brush.jpg';
import productSpray from '@/assets/product-spray.jpg';
import productTool from '@/assets/product-tool.jpg';
import productHelmet from '@/assets/product-helmet.jpg';
import productGoggles from '@/assets/product-goggles.jpg';
import productGloves from '@/assets/product-gloves.jpg';
import productPoles from '@/assets/product-poles.jpg';
import productBackpack from '@/assets/product-backpack.jpg';
import productJacket from '@/assets/product-jacket.jpg';
import productRope from '@/assets/product-rope.jpg';
import productCarabiner from '@/assets/product-carabiner.jpg';
import productBoots from '@/assets/product-boots.jpg';
import productBottle from '@/assets/product-bottle.jpg';
import productBeacon from '@/assets/product-beacon.jpg';
import productFirstAid from '@/assets/product-firstaid.jpg';

export const products: Product[] = [
  // Waxing Category
  {
    id: '1',
    name: 'Alpine Performance Wax',
    description: 'High-performance all-temperature ski and snowboard wax for optimal glide. Features fluorocarbon-free formula that provides excellent speed across all snow conditions while being environmentally responsible.',
    price: 27.95,
    originalPrice: 34.95,
    image: productWax,
    category: 'Waxing',
    isNew: true,
    discount: 20,
    inStock: true,
  },
  {
    id: '5',
    name: 'Universal Glide Wax Cold',
    description: 'Universal wax optimized for cold conditions (-10°C to -30°C). Perfect for racing and recreational skiing in freezing temperatures. Easy to apply with excellent durability.',
    price: 24.95,
    image: productWax,
    category: 'Waxing',
    inStock: true,
  },
  {
    id: '21',
    name: 'Express Liquid Wax Spray',
    description: 'Quick-application liquid wax spray for on-the-go maintenance. Perfect for touch-ups between major waxing sessions. Dries in seconds and provides instant glide improvement.',
    price: 19.95,
    image: productSpray,
    category: 'Waxing',
    isNew: true,
    inStock: true,
  },

  // Tools Category
  {
    id: '2',
    name: 'Base Brush Oval Steel Wire',
    description: 'Professional oval steel wire brush for base cleaning and structure maintenance. Opens the ski base structure for better wax absorption. Essential tool for any serious tuning kit.',
    price: 55.95,
    originalPrice: 69.95,
    image: productBrush,
    category: 'Tools',
    isNew: true,
    discount: 20,
    inStock: true,
  },
  {
    id: '4',
    name: 'Rotary Merino Wool Roller',
    description: 'Premium merino wool roller for smooth and efficient base finishing. Creates a perfect polished surface after waxing. Natural wool provides optimal results without damaging the base.',
    price: 59.95,
    originalPrice: 74.95,
    image: productTool,
    category: 'Tools',
    isNew: true,
    discount: 20,
    inStock: true,
  },
  {
    id: '6',
    name: 'Nylon Base Brush',
    description: 'Soft nylon brush for gentle base cleaning and polishing. Ideal for removing wax residue and polishing the base to a perfect shine. Won\'t damage delicate base materials.',
    price: 32.95,
    image: productBrush,
    category: 'Tools',
    inStock: true,
  },
  {
    id: '7',
    name: 'Ski Edge Tuning Kit',
    description: 'Complete edge tuning kit with files and guides for precise edge maintenance. Includes side edge file, base edge file, diamond stones, and angle guides. Everything you need for professional edge tuning at home.',
    price: 89.95,
    originalPrice: 109.95,
    image: productTool,
    category: 'Tools',
    discount: 18,
    inStock: true,
  },
  {
    id: '22',
    name: 'Digital Wax Iron Pro',
    description: 'Professional digital wax iron with precise temperature control from 100°C to 165°C. Large base plate ensures even heat distribution. Perfect for all types of wax applications.',
    price: 129.95,
    originalPrice: 159.95,
    image: productTool,
    category: 'Tools',
    discount: 19,
    inStock: true,
  },

  // Care Category
  {
    id: '3',
    name: 'Eco Textile Waterproofing 500 ML',
    description: 'Environmentally friendly textile waterproofing spray for outdoor gear. Protects jackets, pants, and gloves from moisture while maintaining breathability. PFC-free formula is safe for you and the environment.',
    price: 21.95,
    image: productSpray,
    category: 'Care',
    isNew: true,
    inStock: true,
  },
  {
    id: '8',
    name: 'Leather Waterproof Spray',
    description: 'Professional-grade waterproofing for leather boots and accessories. Creates an invisible barrier against water and salt while preserving leather flexibility. Extends the life of your expensive boots.',
    price: 18.95,
    image: productSpray,
    category: 'Care',
    inStock: true,
  },
  {
    id: '23',
    name: 'Boot Dryer Thermal System',
    description: 'Efficient boot and glove dryer with gentle heat circulation. Dries wet gear overnight without damaging materials. Features silent operation and automatic shut-off timer.',
    price: 69.95,
    image: productTool,
    category: 'Care',
    inStock: true,
  },

  // Safety Equipment Category
  {
    id: '9',
    name: 'ProTech Ski Helmet',
    description: 'Advanced protection ski helmet with MIPS technology for enhanced safety. Adjustable ventilation system keeps you comfortable in all conditions. Removable ear pads and goggle clip included. Certified to ASTM F2040 and CE EN1077 standards.',
    price: 149.95,
    originalPrice: 189.95,
    image: productHelmet,
    category: 'Safety Equipment',
    discount: 21,
    inStock: true,
  },
  {
    id: '15',
    name: 'Avalanche Beacon Pro',
    description: 'Professional avalanche transceiver with triple antenna technology for fastest victim location. Range up to 60 meters with intuitive search interface. Essential backcountry safety equipment with long battery life and backup mode.',
    price: 349.95,
    image: productBeacon,
    category: 'Safety Equipment',
    inStock: true,
  },
  {
    id: '16',
    name: 'Mountain First Aid Kit',
    description: 'Comprehensive first aid kit designed specifically for mountain sports. Contains 120+ items including bandages, medications, emergency blanket, and wilderness medicine guide. Compact and waterproof case.',
    price: 79.95,
    image: productFirstAid,
    category: 'Safety Equipment',
    inStock: true,
  },

  // Accessories Category
  {
    id: '10',
    name: 'Premium Ski Goggles',
    description: 'High-performance ski goggles with cylindrical double lens and anti-fog coating. 100% UV protection with excellent peripheral vision. Interchangeable lens system for various light conditions. OTG compatible for glasses wearers.',
    price: 119.95,
    originalPrice: 149.95,
    image: productGoggles,
    category: 'Accessories',
    discount: 20,
    inStock: true,
  },
  {
    id: '11',
    name: 'Thermal Winter Gloves',
    description: 'Professional winter sports gloves with 3M Thinsulate insulation and waterproof Gore-Tex membrane. Touchscreen compatible fingertips let you use devices without removing gloves. Reinforced palm for durability.',
    price: 89.95,
    image: productGloves,
    category: 'Accessories',
    inStock: true,
  },
  {
    id: '12',
    name: 'Carbon Fiber Ski Poles',
    description: 'Ultra-lightweight carbon fiber ski poles with ergonomic grips and adjustable straps. Durable carbide tips for all terrain conditions. Available in multiple lengths from 105cm to 135cm.',
    price: 79.95,
    originalPrice: 99.95,
    image: productPoles,
    category: 'Accessories',
    discount: 20,
    inStock: true,
  },
  {
    id: '14',
    name: 'Insulated Water Bottle 750ml',
    description: 'Double-wall vacuum insulated stainless steel water bottle. Keeps drinks cold for 24 hours or hot for 12 hours. Wide mouth for easy filling and cleaning. Leak-proof lid with carrying loop.',
    price: 34.95,
    image: productBottle,
    category: 'Accessories',
    inStock: true,
  },

  // Apparel Category
  {
    id: '13',
    name: 'Alpine Pro Winter Jacket',
    description: 'Premium insulated winter sports jacket with 700-fill down and waterproof outer shell. Features include powder skirt, helmet-compatible hood, multiple pockets, and underarm ventilation zips. Available in sizes XS to XXL.',
    price: 299.95,
    originalPrice: 399.95,
    image: productJacket,
    category: 'Apparel',
    discount: 25,
    inStock: true,
  },
  {
    id: '17',
    name: 'Performance Ski Boots',
    description: 'Advanced all-mountain ski boots with 100 flex rating. Four-buckle closure system with micro-adjustable buckles. Heat-moldable liner for custom fit. Perfect for intermediate to advanced skiers seeking comfort and performance.',
    price: 449.95,
    image: productBoots,
    category: 'Apparel',
    inStock: true,
  },

  // Backpacks & Bags Category
  {
    id: '18',
    name: 'Alpine Hiking Backpack 30L',
    description: 'Technical hiking backpack with 30-liter capacity. Features include hydration system compatibility, multiple compartments, adjustable suspension, and integrated rain cover. Perfect for day hikes and ski touring.',
    price: 129.95,
    image: productBackpack,
    category: 'Backpacks & Bags',
    inStock: true,
  },
  {
    id: '24',
    name: 'Ski Boot Bag Pro',
    description: 'Durable ski boot bag with ventilated compartments and external pockets for accessories. Padded shoulder straps for comfortable carrying. Water-resistant fabric protects your gear.',
    price: 59.95,
    image: productBackpack,
    category: 'Backpacks & Bags',
    inStock: true,
  },

  // Climbing Equipment Category
  {
    id: '19',
    name: 'Dynamic Climbing Rope 60m',
    description: 'Professional dynamic climbing rope, 60 meters length, 9.8mm diameter. UIAA certified with dry treatment for all-weather use. Excellent handling and durability for sport and trad climbing.',
    price: 189.95,
    image: productRope,
    category: 'Climbing Equipment',
    inStock: true,
  },
  {
    id: '20',
    name: 'Aluminum Carabiner Set',
    description: 'Set of 5 lightweight aluminum carabiners with wire gate design. Each rated to 24kN. Perfect for quickdraws, gear organization, and general climbing use. Color-coded for easy identification.',
    price: 49.95,
    image: productCarabiner,
    category: 'Climbing Equipment',
    inStock: true,
  },
];
