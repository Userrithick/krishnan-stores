import { useState } from 'react';
import { Tag, Copy, Check, Plus, Minus } from 'lucide-react';
import { PRODUCTS, COUPONS } from '../data/mockData';
import BottomNav from '../components/BottomNav';

export default function OffersScreen({ cart, onUpdateCart, onChangeTab }) {
  const [copiedCode, setCopiedCode] = useState('');

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div className="pb-6">
        <header className="bg-white px-4 py-4 border-b border-gray-100 sticky top-0 z-30">
          <h1 className="text-lg font-bold text-gray-900">Offers & Coupons</h1>
        </header>

        <main className="p-4 space-y-5">
          {/* Coupons */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-gray-900">Available Coupons</h2>
            {Object.entries(COUPONS).map(([code, discount]) => (
              <div
                key={code}
                className="bg-white rounded-2xl p-4 border-2 border-dashed border-blue-200 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                    <Tag className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-gray-900">{code}</p>
                    <p className="text-xs text-gray-500">
                      Flat ₹{discount} off on your grocery order
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(code)}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg flex items-center gap-1 hover:bg-blue-700 hover:text-white transition-colors cursor-pointer shrink-0"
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
            <h2 className="text-sm font-bold text-gray-900 mb-3">Hot Deals</h2>
            <div className="grid grid-cols-2 gap-3">
              {PRODUCTS.map((product) => {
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
                      <div className="h-16 flex items-center justify-center text-4xl my-2">
                        {product.emoji}
                      </div>
                      <p className="text-xs font-bold text-gray-900 leading-snug">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-gray-500">{product.unit}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-extrabold text-gray-900">
                          ₹{product.price}
                        </p>
                        <p className="text-[10px] text-gray-400 line-through">
                          ₹{product.mrp}
                        </p>
                      </div>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onUpdateCart(product.id, 1)}
                          className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-bold hover:bg-blue-700 hover:text-white cursor-pointer"
                        >
                          Add
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 bg-blue-700 text-white rounded-lg px-1.5 py-1">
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