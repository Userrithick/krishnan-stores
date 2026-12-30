export const DEFAULT_ADDRESS = {
  label: 'Home',
  line: '6th Cross St, Shenoy Nagar, Chennai 600030',
};

export const CATEGORIES = [
  { id: 'fruits', name: 'Fruits & Veg', color: 'bg-green-50' },
  { id: 'dairy', name: 'Dairy & Breakfast', color: 'bg-blue-50' },
  { id: 'snacks', name: 'Snacks & Drinks', color: 'bg-orange-50' },
  { id: 'personal', name: 'Personal Care', color: 'bg-purple-50' },
  { id: 'home', name: 'Home Care', color: 'bg-cyan-50' },
  { id: 'oils', name: 'Oils & Masalas', color: 'bg-amber-50' },
  { id: 'baby', name: 'Baby Care', color: 'bg-pink-50' },
  { id: 'atta', name: 'Atta & Flours', color: 'bg-yellow-50' },
];

export const PRODUCTS = [
  // 1. Fruits & Veg (4 items)
  { id: 1, name: 'Apple (Kashmir)', unit: '1 kg', price: 189, mrp: 249, discount: '25% OFF', category: 'fruits', emoji: '🍎' },
  { id: 2, name: 'Banana (Robusta)', unit: '1 Dozen', price: 59, mrp: 75, discount: '20% OFF', category: 'fruits', emoji: '🍌' },
  { id: 3, name: 'Fresh Tomato', unit: '1 kg', price: 38, mrp: 50, discount: '24% OFF', category: 'fruits', emoji: '🍅' },
  { id: 4, name: 'Onion (Red)', unit: '1 kg', price: 42, mrp: 55, discount: '23% OFF', category: 'fruits', emoji: '🧅' },

  // 2. Dairy & Breakfast (4 items)
  { id: 5, name: 'Amul Taaza Milk', unit: '500 ml', price: 27, mrp: 32, discount: '15% OFF', category: 'dairy', emoji: '🥛' },
  { id: 6, name: 'Brown Bread', unit: '400 g', price: 45, mrp: 50, discount: '10% OFF', category: 'dairy', emoji: '🍞' },
  { id: 7, name: 'Farm Fresh Eggs', unit: '6 pcs', price: 48, mrp: 60, discount: '20% OFF', category: 'dairy', emoji: '🥚' },
  { id: 8, name: 'Amul Butter', unit: '100 g', price: 56, mrp: 62, discount: '10% OFF', category: 'dairy', emoji: '🧈' },

  // 3. Snacks & Drinks (4 items)
  { id: 9, name: 'Classic Salted Chips', unit: '90 g', price: 28, mrp: 35, discount: '20% OFF', category: 'snacks', emoji: '🥔' },
  { id: 10, name: 'Orange Juice', unit: '1 L', price: 99, mrp: 120, discount: '18% OFF', category: 'snacks', emoji: '🧃' },
  { id: 11, name: 'Butter Cookies', unit: '200 g', price: 45, mrp: 55, discount: '18% OFF', category: 'snacks', emoji: '🍪' },
  { id: 12, name: 'Cold Coffee Can', unit: '180 ml', price: 35, mrp: 45, discount: '22% OFF', category: 'snacks', emoji: '🥤' },

  // 4. Personal Care (4 items)
  { id: 13, name: 'Mild Shampoo', unit: '180 ml', price: 149, mrp: 185, discount: '19% OFF', category: 'personal', emoji: '🧴' },
  { id: 14, name: 'Bath Soap (Pack of 3)', unit: '3 x 100 g', price: 105, mrp: 126, discount: '17% OFF', category: 'personal', emoji: '🧼' },
  { id: 15, name: 'Mint Toothpaste', unit: '150 g', price: 89, mrp: 105, discount: '15% OFF', category: 'personal', emoji: '🪥' },
  { id: 16, name: 'Hand Wash Refill', unit: '750 ml', price: 119, mrp: 149, discount: '20% OFF', category: 'personal', emoji: '🫧' },

  // 5. Home Care (4 items)
  { id: 17, name: 'Dishwash Liquid', unit: '500 ml', price: 95, mrp: 119, discount: '20% OFF', category: 'home', emoji: '🧽' },
  { id: 18, name: 'Floor Cleaner', unit: '1 L', price: 165, mrp: 199, discount: '17% OFF', category: 'home', emoji: '🧹' },
  { id: 19, name: 'Detergent Powder', unit: '1 kg', price: 129, mrp: 155, discount: '17% OFF', category: 'home', emoji: '🧺' },
  { id: 20, name: 'Kitchen Tissue Roll', unit: '2 Rolls', price: 79, mrp: 99, discount: '20% OFF', category: 'home', emoji: '🧻' },

  // 6. Oils & Masalas (4 items)
  { id: 21, name: 'Sunflower Cooking Oil', unit: '1 L', price: 135, mrp: 165, discount: '18% OFF', category: 'oils', emoji: '🌻' },
  { id: 22, name: 'Turmeric Powder', unit: '200 g', price: 54, mrp: 68, discount: '21% OFF', category: 'oils', emoji: '🟡' },
  { id: 23, name: 'Red Chilli Powder', unit: '200 g', price: 72, mrp: 89, discount: '19% OFF', category: 'oils', emoji: '🌶️' },
  { id: 24, name: 'Tata Iodized Salt', unit: '1 kg', price: 24, mrp: 28, discount: '14% OFF', category: 'oils', emoji: '🧂' },

  // 7. Baby Care (4 items)
  { id: 25, name: 'Baby Wipes', unit: '72 pcs', price: 129, mrp: 169, discount: '24% OFF', category: 'baby', emoji: '🧻' },
  { id: 26, name: 'Baby Lotion', unit: '200 ml', price: 155, mrp: 190, discount: '18% OFF', category: 'baby', emoji: '🧴' },
  { id: 27, name: 'Baby Soap (Gentle)', unit: '75 g', price: 58, mrp: 70, discount: '17% OFF', category: 'baby', emoji: '🧼' },
  { id: 28, name: 'Baby Feeding Bottle', unit: '250 ml', price: 179, mrp: 225, discount: '20% OFF', category: 'baby', emoji: '🍼' },

  // 8. Atta & Flours (4 items)
  { id: 29, name: 'Aashirvaad Atta', unit: '5 kg', price: 279, mrp: 399, discount: '30% OFF', category: 'atta', emoji: '🌾' },
  { id: 30, name: 'Basmati Rice', unit: '1 kg', price: 115, mrp: 145, discount: '21% OFF', category: 'atta', emoji: '🍚' },
  { id: 31, name: 'Toor Dal', unit: '1 kg', price: 169, mrp: 205, discount: '18% OFF', category: 'atta', emoji: '🥣' },
  { id: 32, name: 'Rava / Sooji', unit: '500 g', price: 32, mrp: 40, discount: '20% OFF', category: 'atta', emoji: '🌾' },
];

export const COUPONS = [
  { code: 'SAVE50', discount: 50, minOrder: 299, desc: 'Flat ₹50 off on orders above ₹299' },
  { code: 'FRESH100', discount: 100, minOrder: 599, desc: 'Flat ₹100 off on orders above ₹599' },
  { code: 'KRISHNAN20', discount: 20, minOrder: 149, desc: 'Flat ₹20 off on orders above ₹149' },
];