export const CATEGORIES = [
  { id: 'fruits', name: 'Fruits & Vegetables', color: 'bg-green-50' },
  { id: 'dairy', name: 'Dairy & Breakfast', color: 'bg-blue-50' },
  { id: 'snacks', name: 'Snacks & Beverages', color: 'bg-amber-50' },
  { id: 'personal', name: 'Personal Care', color: 'bg-purple-50' },
  { id: 'home', name: 'Home Care', color: 'bg-cyan-50' },
  { id: 'oils', name: 'Oils & Masalas', color: 'bg-orange-50' },
  { id: 'baby', name: 'Baby Care', color: 'bg-pink-50' },
  { id: 'staples', name: 'Atta, Rice & Pulses', color: 'bg-yellow-50' },
];

export const PRODUCTS = [
  {
    id: 1,
    name: 'Apple (Kashmir)',
    unit: '1 kg',
    price: 189,
    mrp: 249,
    discount: '25% OFF',
    category: 'fruits',
    emoji: '🍎',
  },
  {
    id: 2,
    name: 'Banana (Robusta)',
    unit: '1 Dozen',
    price: 59,
    mrp: 75,
    discount: '20% OFF',
    category: 'fruits',
    emoji: '🍌',
  },
  {
    id: 3,
    name: 'Amul Taaza Milk',
    unit: '500 ml',
    price: 27,
    mrp: 32,
    discount: '15% OFF',
    category: 'dairy',
    emoji: '🥛',
  },
  {
    id: 4,
    name: 'Aashirvaad Atta',
    unit: '5 kg',
    price: 279,
    mrp: 399,
    discount: '30% OFF',
    category: 'staples',
    emoji: '🌾',
  },
];

export const DEFAULT_ADDRESS = {
  label: 'Home',
  line: 'No.12, 4th Main Road, Velachery, Chennai - 600042',
};

export const COUPONS = {
  SAVE50: 50,
};