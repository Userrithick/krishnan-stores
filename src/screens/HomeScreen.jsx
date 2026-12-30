import { useState, useEffect, useRef } from 'react';
import { MapPin, Search, ShoppingCart, ChevronRight, Plus, Minus } from 'lucide-react';
import { CATEGORIES, PRODUCTS, DEFAULT_ADDRESS } from '../data/mockData';
import BottomNav from '../components/BottomNav';

export default function HomeScreen({
  cart,
  address = DEFAULT_ADDRESS,
  selectedCategory = 'all',
  onSelectCategory,
  onUpdateCart,
  onGoToCheckout,
  onChangeTab,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const productsRef = useRef(null);

  useEffect(() => {
    if (selectedCategory !== 'all' && productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedCategory]);

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeCategoryName =
    selectedCategory === 'all'
      ? 'Top Deals for You'
      : CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'Products';

  const handleViewAllProducts = () => {
    setSearchQuery('');
    onSelectCategory('all');
    if (productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF2F6] flex flex-col justify-between pb-24">
      <div>
        {/* Top Bar: Address & Cart */}
        <header className="bg-white/95 backdrop-blur-md px-4 pt-4 pb-3 sticky top-0 z-30 border-b border-slate-200/70">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onChangeTab('profile')}
              className="flex items-start gap-2 min-w-0 text-left cursor-pointer"
            >
              <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 leading-tight">
                  Deliver to {address.label}
                </p>
                <p className="text-xs text-slate-500 truncate">{address.line}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={onGoToCheckout}
              className="relative p-2.5 bg-slate-100 text-slate-800 rounded-xl hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-emerald-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Search Bar */}
          <div className="mt-3 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for groceries, veggies, snacks..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#EEF2F6] rounded-xl text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-600/25 focus:bg-white border border-slate-200 focus:border-blue-600 transition-all"
            />
          </div>
        </header>

        <main className="px-3 mt-4 space-y-6">
          {/* Dark Slate Hero Banner matching BottomNav */}
          <section className="relative overflow-hidden bg-gradient-to-br from-[#18181b] via-slate-900 to-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-lg shadow-slate-900/15">
            <div className="absolute -right-8 -top-8 w-36 h-36 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300 bg-blue-500/15 border border-blue-400/25 px-2.5 py-0.5 rounded-full">
                Krishnan Stores
              </span>
              <h2 className="mt-2.5 text-xl font-extrabold text-white leading-tight">
                Daily Essentials <br /> in Minutes
              </h2>
              <p className="mt-1 text-xs text-slate-300">
                Groceries, Fresh Produce &amp; More
              </p>
              <button
                type="button"
                onClick={handleViewAllProducts}
                className="mt-3.5 inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-md shadow-blue-600/30 transition-colors cursor-pointer"
              >
                Shop Now <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="relative z-10 text-6xl select-none drop-shadow-lg">
              🛍️
            </div>
          </section>

          {/* Categories Grid */}
          <section>
            <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="text-base font-bold text-slate-900">Categories</h3>
              {selectedCategory !== 'all' ? (
                <button
                  type="button"
                  onClick={() => onSelectCategory('all')}
                  className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  Clear Filter
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onChangeTab('categories')}
                  className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  See All &gt;
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(isSelected ? 'all' : cat.id)}
                    className={`bg-white p-2 rounded-xl text-center border-2 transition-all cursor-pointer shadow-xs ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/40 shadow-sm'
                        : 'border-transparent hover:border-slate-200'
                    }`}
                  >
                    <p className="text-[11px] font-semibold text-slate-800 leading-tight">
                      {cat.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Filtered Products / Top Deals (3 per row, compact square cards) */}
          <section ref={productsRef} className="scroll-mt-32">
            <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="text-base font-bold text-slate-900">
                {activeCategoryName}
              </h3>
              {(selectedCategory !== 'all' || searchQuery !== '') && (
                <button
                  type="button"
                  onClick={handleViewAllProducts}
                  className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  View All &gt;
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <p className="text-center text-sm text-slate-500 py-8 bg-white rounded-xl border border-slate-200/70">
                No products found matching &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {filteredProducts.map((product) => {
                  const qty = cart[product.id] || 0;
                  return (
                    <div
                      key={product.id}
                      className="relative overflow-hidden bg-white rounded-2xl p-2 border border-slate-200/70 shadow-xs flex flex-col justify-between min-h-[148px]"
                    >
                      {/* Previous top-left solid green corner triangle offer badge */}
                      {product.discount && (
                        <div
                          className="absolute top-0 left-0 w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 z-10 pointer-events-none flex items-start justify-start"
                          style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
                        >
                          <span className="text-[8.5px] font-extrabold text-white uppercase leading-tight -rotate-45 origin-top-left translate-y-6 translate-x-0.5 text-center">
                            {product.discount}
                          </span>
                        </div>
                      )}

                      <div>
                        <div className="h-12 flex items-center justify-center text-3xl mt-4 mb-1 select-none">
                          {product.emoji}
                        </div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight line-clamp-2">
                          {product.name}
                        </p>
                        <p className="text-[10px] text-slate-500 truncate mt-0.5">
                          {product.unit}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-1">
                        <div className="leading-none">
                          <p className="text-xs font-extrabold text-slate-900">
                            ₹{product.price}
                          </p>
                          <p className="text-[9px] text-slate-400 line-through mt-0.5">
                            ₹{product.mrp}
                          </p>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => onUpdateCart(product.id, 1)}
                            className="px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-md text-[10px] font-bold hover:bg-blue-600 hover:text-white transition-colors cursor-pointer shrink-0"
                          >
                            Add
                          </button>
                        ) : (
                          <div className="flex items-center gap-0.5 bg-blue-600 text-white rounded-md px-1 py-0.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onUpdateCart(product.id, -1)}
                              className="p-0.5 hover:bg-blue-500 rounded cursor-pointer"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="text-[10px] font-bold min-w-[10px] text-center">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateCart(product.id, 1)}
                              className="p-0.5 hover:bg-blue-500 rounded cursor-pointer"
                            >
                              <Plus className="w-2.5 h-2.5" />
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
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 z-40">
          <button
            type="button"
            onClick={onGoToCheckout}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between font-semibold text-sm cursor-pointer transition-colors"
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