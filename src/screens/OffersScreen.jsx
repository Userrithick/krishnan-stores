import { useState } from 'react';
import { Tag, Copy, Check, Plus, Minus, ArrowLeft } from 'lucide-react';
import { PRODUCTS, COUPONS } from '../data/mockData';
import BottomNav from '../components/BottomNav';

export default function OffersScreen({ cart, onUpdateCart, onChangeTab }) {
  const [copiedCode, setCopiedCode] = useState('');

  // Support both array and object COUPONS formats safely
  const couponList = Array.isArray(COUPONS)
    ? COUPONS.map((c) => ({
        code: c.code,
        discount: c.discount,
        desc: c.desc || `Flat ₹${c.discount} off on your grocery order`,
      }))
    : Object.entries(COUPONS).map(([code, discount]) => ({
        code,
        discount,
        desc: `Flat ₹${discount} off on your grocery order`,
      }));

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 1500);
  };

  return (
    <div className="min-h-screen bg-[#EEF2F6] flex flex-col justify-between pb-24">
      <div>
        <header className="bg-white/95 backdrop-blur-md px-4 py-4 border-b border-slate-200/70 sticky top-0 z-30 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onChangeTab('home')}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-800 cursor-pointer transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">
              Offers &amp; Coupons
            </h1>
            <p className="text-xs text-slate-500">Save more on everyday essentials</p>
          </div>
        </header>

        <main className="p-4 space-y-6">
          {/* Coupons */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Available Coupons</h2>
            {couponList.map(({ code, desc }) => (
              <div
                key={code}
                className="relative overflow-hidden bg-gradient-to-br from-[#18181b] via-slate-900 to-slate-800 rounded-2xl p-4 shadow-md shadow-slate-900/10 flex items-center justify-between gap-3 border border-white/10"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-500/20 border border-blue-400/30 rounded-xl flex items-center justify-center shrink-0">
                    <Tag className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold tracking-wide text-white">
                      {code}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">{desc}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(code)}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                >
                  {copiedCode === code ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>
            ))}
          </section>

          {/* Discounted Deals */}
          <section>
            <h2 className="text-sm font-bold text-slate-900 mb-3">Hot Deals</h2>
            <div className="grid grid-cols-2 gap-3">
              {PRODUCTS.map((product) => {
                const qty = cart[product.id] || 0;
                return (
                  <div
                    key={product.id}
                    className="relative overflow-hidden bg-white rounded-2xl p-3 border border-slate-200/70 shadow-xs flex flex-col justify-between"
                  >
                    {/* Solid green corner triangle offer badge */}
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
                      <div className="h-16 flex items-center justify-center text-4xl mt-4 mb-2 select-none">
                        {product.emoji}
                      </div>
                      <p className="text-xs font-bold text-slate-900 leading-snug">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-slate-500">{product.unit}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">
                          ₹{product.price}
                        </p>
                        <p className="text-[10px] text-slate-400 line-through">
                          ₹{product.mrp}
                        </p>
                      </div>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onUpdateCart(product.id, 1)}
                          className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-bold hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                        >
                          Add
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 bg-blue-600 text-white rounded-lg px-1.5 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateCart(product.id, -1)}
                            className="p-0.5 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold min-w-[12px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCart(product.id, 1)}
                            className="p-0.5 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      <BottomNav activeTab="offers" onChangeTab={onChangeTab} />
    </div>
  );
}