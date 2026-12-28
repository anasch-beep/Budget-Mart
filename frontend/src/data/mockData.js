export const mockCategories = [
  { id: 'fruits-veg', name: 'Fruits & Vegetables', icon: '🥦', count: 48, img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80' },
  { id: 'dairy-eggs', name: 'Dairy & Eggs', icon: '🥛', count: 32, img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80' },
  { id: 'meat-seafood', name: 'Meat & Seafood', icon: '🍗', count: 24, img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80' },
  { id: 'bakery', name: 'Bakery', icon: '🍞', count: 19, img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80' },
  { id: 'beverages', name: 'Beverages', icon: '🧃', count: 40, img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80' },
  { id: 'snacks', name: 'Snacks', icon: '🥨', count: 55, img: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=400&q=80' },
  { id: 'frozen', name: 'Frozen Foods', icon: '🧊', count: 22, img: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=400&q=80' },
  { id: 'pantry', name: 'Pantry Essentials', icon: '🌾', count: 68, img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80' },
  { id: 'household', name: 'Household', icon: '🧼', count: 30, img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=400&q=80' },
  { id: 'personal-care', name: 'Personal Care', icon: '🧴', count: 28, img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80' }
];

export const mockProducts = [
  {
    _id: 'p1',
    title: 'Kala Kulu Golden Apples',
    category: 'Fruits & Vegetables',
    unit: '1 kg pack',
    price: 380,
    originalPrice: 450,
    rating: 4.8,
    reviews: 84,
    discount: '15% OFF',
    badge: 'Farm Fresh',
    inStock: true,
    isDeal: true,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
    description: 'Crisp, hand-picked mountain apples from Quetta orchards. Rich in dietary fiber and naturally sweet.'
  },
  {
    _id: 'p2',
    title: 'Farm Fresh Full Cream Milk',
    category: 'Dairy & Eggs',
    unit: '1 Litre Tetra Pak',
    price: 290,
    originalPrice: 320,
    rating: 4.9,
    reviews: 310,
    discount: '9% OFF',
    badge: 'Daily Essential',
    inStock: true,
    isDeal: false,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
    description: '100% pure, pasteurized, homogenized full-fat milk fortified with vitamins A and D.'
  },
  {
    _id: 'p3',
    title: 'Super Kernel Basmati Rice',
    category: 'Pantry Essentials',
    unit: '5 kg Bag',
    price: 1950,
    originalPrice: 2200,
    rating: 4.9,
    reviews: 192,
    discount: '11% OFF',
    badge: 'Aged 2 Years',
    inStock: true,
    isDeal: true,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    description: 'Long-grain fragrant Basmati harvested from the Chenab basin. Non-sticky texture with distinct aroma.'
  },
  {
    _id: 'p4',
    title: 'Golden Crust Multigrain Bread',
    category: 'Bakery',
    unit: 'Large Loaf (750g)',
    price: 210,
    originalPrice: 240,
    rating: 4.7,
    reviews: 58,
    discount: null,
    badge: 'Baked Today',
    inStock: true,
    isDeal: false,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    description: 'Slow-fermented artisan sandwich bread infused with flaxseed, chia, oats, and sunflower kernels.'
  },
  {
    _id: 'p5',
    title: 'Pure Premium Canola Cooking Oil',
    category: 'Pantry Essentials',
    unit: '3 Litres Pouch / Tin',
    price: 1650,
    originalPrice: 1850,
    rating: 4.8,
    reviews: 140,
    discount: '10% OFF',
    badge: 'Heart Healthy',
    inStock: true,
    isDeal: true,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    description: 'Triple-refined, low-absorb canola oil enriched with Omega-3 and Omega-6 fatty acids.'
  },
  {
    _id: 'p6',
    title: 'Desi Cage-Free Organic Eggs',
    category: 'Dairy & Eggs',
    unit: '12 Large Eggs Tray',
    price: 420,
    originalPrice: 480,
    rating: 4.9,
    reviews: 220,
    discount: '12% OFF',
    badge: 'Organic',
    inStock: true,
    isDeal: false,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80',
    description: 'Golden yolk, grain-fed free-range eggs sourced daily from certified hygienic rural farms.'
  },
  {
    _id: 'p7',
    title: 'Fresh Sindhri Mangoes / Oranges',
    category: 'Fruits & Vegetables',
    unit: '2 kg Box',
    price: 550,
    originalPrice: 650,
    rating: 4.9,
    reviews: 95,
    discount: '15% OFF',
    badge: 'Bestseller',
    inStock: true,
    isDeal: true,
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
    description: 'Naturally sweetened premium citrus and orchard fruits harvested at peak maturity.'
  },
  {
    _id: 'p8',
    title: 'Chilled Chicken Breast Fillets',
    category: 'Meat & Seafood',
    unit: '1 kg vacuum sealed',
    price: 980,
    originalPrice: 1100,
    rating: 4.8,
    reviews: 78,
    discount: '11% OFF',
    badge: 'Fresh Chilled',
    inStock: true,
    isDeal: false,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80',
    description: 'Antibiotic-free, skinless boneless chicken breast cuts ready for healthy high-protein cooking.'
  }
];

export const mockPromos = [
  {
    id: 1,
    title: 'Shop Within Your Limits, Waste Zero.',
    subtitle: 'Budget-First grocery shopping algorithm guarantees checkout with zero overspending shock.',
    cta: 'Set Session Budget',
    tag: 'Financial Awareness',
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 2,
    title: 'Farm Fresh Organic Staples Up to 20% Off',
    subtitle: 'Direct farm arrivals from Punjab orchards with continuous budget consumption tracking.',
    cta: 'Browse Fresh Aisles',
    tag: 'Weekly Essentials',
    img: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1400&q=80'
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: 'Ayesha Tariq',
    role: 'Home Economist, Lahore',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    quote: 'BudgetMart changed the way our family does monthly grocery runs. The real-time 75% and 90% threshold alert saved us from Rs. 4,000+ accidental impulse purchases every single month!',
    rating: 5
  },
  {
    id: 2,
    name: 'Hamza Bilal',
    role: 'Software Consultant, Karachi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    quote: 'The budget card right in the navigation bar means I never have to calculate prices manually on a phone calculator while putting items in my basket. Beautiful and truly productive!',
    rating: 5
  },
  {
    id: 3,
    name: 'Dr. Mariam Shah',
    role: 'Healthcare Professional, Islamabad',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote: 'The idea of putting budget first and products second is revolutionary. Clean interface, no clutter, and prompt 30-minute delivery.',
    rating: 5
  }
];