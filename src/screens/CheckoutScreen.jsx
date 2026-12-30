import { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  Minus,
  Plus,
  Tag,
  CreditCard,
  Smartphone,
  Banknote,
} from 'lucide-react';
import { PRODUCTS, DEFAULT_ADDRESS, COUPONS } from '../data/mockData';

export default function CheckoutScreen({
  cart,
  address = DEFAULT_ADDRESS,
  onUpdateCart,
  onBack,
  onPlaceOrder,
}) {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMsg, setCouponMsg] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isPlacing, setIsPlacing] = useState(false);

  // Support both array and object COUPONS formats safely
  const getCouponDiscount = (code) => {
    if (Array.isArray(COUPONS)) {
      const found = COUPONS.find((c) => c.code === code);
      return found ? found.discount : 0;
    }
    return COUPONS[code] || 0;
  };

  // Convert cart object into array of product details + qty
  const cartItems = PRODUCTS.filter((p) => (cart[p.id] || 0) > 0).map((p) => ({
    ...p,
    qty: cart[p.id],
  }));

  // Derived bill calculations
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const itemTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = itemTotal >= 299 || itemTotal === 0 ? 0 : 39;
  const discount = appliedCoupon ? getCouponDiscount(appliedCoupon) : 0;
  const totalPayable = Math.max(0, itemTotal + deliveryFee - discount);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    const value = getCouponDiscount(code);
    if (value > 0) {
      setAppliedCoupon(code);
      setCouponMsg(`Coupon ${code} applied! You saved ₹${value}.`);
    } else {
      setAppliedCoupon(null);
      setCouponMsg('Invalid coupon. Try SAVE50');
    }
  };

  const handleConfirmOrder = () => {
    if (cartItems.length === 0 || isPlacing) return;
    setIsPlacing(true);
    setTimeout(() => {
      onPlaceOrder({
        totalPayable,
        paymentMethod,
        itemCount: totalCount,
      });
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#EEF2F6] flex flex-col justify-between pb-20">
      <div>
        {/* Top Header */}
        <header className="bg-white/95 backdrop-blur-md px-4 py-3.5 flex items-center gap-3 sticky top-0 z-30 border-b border-slate-200/70">
          <button
            type="button"
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-800 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold text-slate-900">Checkout &amp; Payment</h1>
        </header>

        <main className="p-4 space-y-4">
          {/* Delivery Address */}
          <section className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/70 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Deliver to {address.label}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {address.line}
                </p>
              </div>
            </div>
          </section>

          {/* Order Items */}
          <section className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/70">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-900">
                Order Items ({totalCount})
              </h2>
              <button
                type="button"
                onClick={onBack}
                className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                Edit Items
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-sm text-slate-500">Your cart is empty.</p>
                <button
                  type="button"
                  onClick={onBack}
                  className="mt-3 px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 bg-[#EEF2F6] rounded-xl flex items-center justify-center text-2xl shrink-0">
                        {item.emoji}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">{item.unit}</p>
                        <p className="text-xs font-bold text-slate-800 mt-0.5">
                          ₹{item.price}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-[#EEF2F6] rounded-lg px-2 py-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateCart(item.id, -1)}
                        className="p-0.5 text-slate-700 hover:text-blue-600 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold min-w-[14px] text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateCart(item.id, 1)}
                        className="p-0.5 text-slate-700 hover:text-blue-600 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Apply Coupon */}
          <section className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/70">
            <div className="flex items-center gap-2 mb-2.5">
              <Tag className="w-4 h-4 text-emerald-600" />
              <h2 className="text-sm font-bold text-slate-900">Apply Coupon</h2>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Enter code (e.g. SAVE50)"
                className="flex-1 px-3 py-2 text-sm bg-[#EEF2F6] border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-600 uppercase"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-4 py-2 bg-[#18181b] text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            {couponMsg && (
              <p
                className={`mt-2 text-xs font-medium ${
                  appliedCoupon ? 'text-emerald-600' : 'text-red-600'
                }`}
              >
                {couponMsg}
              </p>
            )}
          </section>

          {/* Bill Details */}
          <section className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/70 space-y-2.5">
            <h2 className="text-sm font-bold text-slate-900 mb-1">Bill Details</h2>
            <div className="flex justify-between text-xs text-slate-600">
              <span>Item Total ({totalCount} items)</span>
              <span className="font-semibold text-slate-900">₹{itemTotal}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600">
              <span>Delivery Fee</span>
              <span>
                {deliveryFee === 0 ? (
                  <>
                    <span className="line-through text-slate-400 mr-1">₹39</span>
                    <span className="font-semibold text-emerald-600">₹0</span>
                  </>
                ) : (
                  <span className="font-semibold text-slate-900">₹{deliveryFee}</span>
                )}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-xs text-emerald-600 font-medium">
                <span>Coupon Discount ({appliedCoupon})</span>
                <span>−₹{discount}</span>
              </div>
            )}
            <div className="pt-2.5 border-t border-slate-100 flex justify-between text-sm font-extrabold text-slate-900">
              <span>Total Payable</span>
              <span>₹{totalPayable}</span>
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/70 space-y-2.5">
            <h2 className="text-sm font-bold text-slate-900 mb-1">Payment Method</h2>

            {[
              { id: 'upi', label: 'UPI (Google Pay, PhonePe, Paytm)', icon: Smartphone },
              { id: 'card', label: 'Debit / Credit Card', icon: CreditCard },
              { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
            ].map(({ id, label, icon: Icon }) => (
              <label
                key={id}
                className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${
                  paymentMethod === id
                    ? 'border-blue-600 bg-blue-50/40'
                    : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === id}
                  onChange={() => setPaymentMethod(id)}
                  className="accent-blue-600"
                />
                <Icon className="w-4 h-4 text-slate-700" />
                <span className="text-xs font-semibold text-slate-800">{label}</span>
              </label>
            ))}
          </section>
        </main>
      </div>

      {/* Bottom Sticky Pay Bar */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 flex items-center justify-between gap-4 z-40">
          <div>
            <p className="text-[11px] text-slate-500">Total Payable</p>
            <p className="text-lg font-extrabold text-slate-900">₹{totalPayable}</p>
          </div>
          <button
            type="button"
            disabled={isPlacing}
            onClick={handleConfirmOrder}
            className="flex-1 max-w-[200px] py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer"
          >
            {isPlacing ? 'Placing...' : 'Place Order'}
          </button>
        </div>
      )}
    </div>
  );
}