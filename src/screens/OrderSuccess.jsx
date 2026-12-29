import { CheckCircle2, MapPin, Clock, Package } from 'lucide-react';
import { DEFAULT_ADDRESS } from '../data/mockData';
import BottomNav from '../components/BottomNav';

export default function OrderSuccess({
  order,
  address = DEFAULT_ADDRESS,
  onTrackOrder,
  onContinueShopping,
  onChangeTab,
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <main className="p-6 flex flex-col items-center text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mt-6 mb-4">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>

        <h1 className="text-2xl font-extrabold text-gray-900">
          Order Placed Successfully!
        </h1>
        <p className="mt-2 text-sm text-gray-500 max-w-xs">
          Thank you for shopping with Krishnan Stores. Your order has been placed successfully.
        </p>

        {/* Order Summary Card */}
        <div className="w-full bg-white rounded-2xl p-4 mt-6 shadow-xs border border-gray-100 text-left space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <Package className="w-4 h-4 text-blue-700" />
              <span>Order ID</span>
            </div>
            <span className="text-sm font-bold text-gray-900">{order.id}</span>
          </div>

          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <span className="text-xs text-gray-500">Order Total</span>
            <span className="text-base font-extrabold text-gray-900">
              ₹{order.totalPayable}
            </span>
          </div>

          <div className="flex items-start gap-2.5 pt-1">
            <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-gray-900">
                Delivery Details — {address.label}
              </p>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                {address.line}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <Clock className="w-4 h-4 text-green-600 shrink-0" />
            <p className="text-xs text-gray-700">
              <span className="font-semibold">Expected Delivery:</span> Today, 2:00 PM – 4:00 PM
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full space-y-3 mt-6">
          <button
            type="button"
            onClick={onTrackOrder}
            className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-xl shadow-md transition-all cursor-pointer"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={onContinueShopping}
            className="w-full py-3 bg-white hover:bg-gray-50 text-blue-700 border border-blue-200 font-semibold rounded-xl transition-all cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </main>

      <BottomNav activeTab="orders" onChangeTab={onChangeTab || onContinueShopping} />
    </div>
  );
}