import { useState } from 'react';
import { MapPin, Search, ShoppingCart, ChevronRight, Plus, Minus } from 'lucide-react';
import { CATEGORIES, PRODUCTS, DEFAULT_ADDRESS } from '../data/mockData';
import BottomNav from '../components/BottomNav';

export default function HomeScreen({
  cart,
  address = DEFAULT_ADDRESS,
  onUpdateCart,
  onGoToCheckout,
  onChangeTab,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div className="pb-6">
        {/* Top Bar: Address & Cart */}
        <header className="bg-white px-4 pt-4 pb-3 sticky top-0 z-30 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onChangeTab('profile')}
              className="flex items-start gap-2 min-w-0 text-left cursor-pointer"
            >
              <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 leading-tight">
                  Deliver to {address.label}
                </p>
                <p className="text-xs text-gray-500 truncate">{address.line}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={onGoToCheckout}
              className="relative p-2.5 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer shrink-0"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Search Bar */}
          <div className="mt-3 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for groceries, veggies, snacks..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-600/30 focus:bg-white border border-transparent focus:border-blue-600 transition-all"
            />
          </div>
        </header>

        <main className="px-4 mt-4 space-y-6">
          {/* Hero Banner */}
          <section className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200 rounded-2xl p-5 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 bg-white/70 px-2 py-0.5 rounded-full">
                Krishnan Stores
              </span>
              <h2 className="mt-2 text-xl font-extrabold text-gray-900 leading-tight">
                Daily Essentials <br /> in Minutes
              </h2>
              <p className="mt-1 text-xs text-gray-800">
                Groceries, Fresh Produce &amp; More
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className="mt-3 inline-flex items-center gap-1 bg-blue-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                Shop Now <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="text-6xl select-none">🛒</div>
          </section>

          {/* Categories Grid */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-gray-900">Categories</h3>
              {selectedCategory !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                >
                  Clear Filter
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onChangeTab('categories')}
                  className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                >
                  See All &gt;
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(isSelected ? 'all' : cat.id)}
                    className={`${cat.color} p-2.5 rounded-xl text-center border-2 transition-all cursor-pointer ${
                      isSelected ? 'border-blue-600 shadow-sm' : 'border-transparent'
                    }`}
                  >
                    <p className="text-[11px] font-semibold text-gray-800 leading-tight">
                      {cat.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Top Deals / Products */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-gray-900">Top Deals for You</h3>
              <button
                type="button"
                onClick={() => onChangeTab('offers')}
                className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                View All &gt;
              </button>
            </div>

            {filteredProducts.length === 0 ? (
              <p className="text-center text-sm text-gray-500 py-8 bg-white rounded-xl">
                No products found matching &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {filteredProducts.map((product) => {
                  const qty = cart[product.id] || 0;
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl p-3 border border-gray-100 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <span className="inline-block bg-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                          {product.discount}
                        </span>
                        <div className="h-20 flex items-center justify-center text-5xl my-2 select-none">
                          {product.emoji}
                        </div>
                        <p className="text-sm font-bold text-gray-900 leading-snug">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500">{product.unit}</p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-extrabold text-gray-900">
                            ₹{product.price}
                          </p>
                          <p className="text-[11px] text-gray-400 line-through">
                            ₹{product.mrp}
                          </p>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => onUpdateCart(product.id, 1)}
                            className="px-3.5 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-bold hover:bg-blue-700 hover:text-white transition-colors cursor-pointer"
                          >
                            Add
                          </button>
                        ) : (
                          <div className="flex items-center gap-1.5 bg-blue-700 text-white rounded-lg px-1.5 py-1">
                            <button
                              type="button"
                              onClick={() => onUpdateCart(product.id, -1)}
                              className="p-0.5 hover:bg-blue-600 rounded cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold min-w-[14px] text-center">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateCart(product.id, 1)}
                              className="p-0.5 hover:bg-blue-600 rounded cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Floating Checkout Bar when cart has items */}
      {totalItems > 0 && (
        <div className="sticky bottom-16 px-4 pb-2 z-30">
          <button
            type="button"
            onClick={onGoToCheckout}
            className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between font-semibold text-sm cursor-pointer transition-colors"
          >
            <span>{totalItems} {totalItems === 1 ? 'item' : 'items'} in cart</span>
            <span className="flex items-center gap-1">
              View Cart <ChevronRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      <BottomNav activeTab="home" onChangeTab={onChangeTab} />
    </div>
  );
}