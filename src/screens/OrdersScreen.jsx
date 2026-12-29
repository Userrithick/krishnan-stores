import { Package, Clock, CheckCircle2, Truck, MapPin } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function OrdersScreen({ orders, onChangeTab, onReorder }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div className="pb-6">
        <header className="bg-white px-4 py-4 border-b border-gray-100 sticky top-0 z-30">
          <h1 className="text-lg font-bold text-gray-900">My Orders</h1>
        </header>

        <main className="p-4 space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm font-semibold text-gray-700">No orders yet</p>
              <p className="text-xs text-gray-500 mt-1">
                Place your first grocery order to track it here.
              </p>
              <button
                type="button"
                onClick={() => onChangeTab('home')}
                className="mt-4 px-5 py-2.5 bg-blue-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-gray-900">{order.id}</p>
                    <p className="text-[11px] text-gray-500">
                      {order.itemCount} items • {order.date}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 text-[11px] font-bold rounded-full">
                    {order.status}
                  </span>
                </div>

                {/* Live Delivery Progress Bar */}
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] font-semibold text-gray-500">
                  <div className="flex flex-col items-center gap-1 text-green-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirmed</span>
                  </div>
                  <div className="flex-1 h-0.5 bg-green-500 mx-1" />
                  <div className="flex flex-col items-center gap-1 text-blue-700">
                    <Package className="w-4 h-4" />
                    <span>Packing</span>
                  </div>
                  <div className="flex-1 h-0.5 bg-gray-200 mx-1" />
                  <div className="flex flex-col items-center gap-1">
                    <Truck className="w-4 h-4" />
                    <span>On the way</span>
                  </div>
                  <div className="flex-1 h-0.5 bg-gray-200 mx-1" />
                  <div className="flex flex-col items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>Delivered</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    <span>Today, 2:00 PM – 4:00 PM</span>
                  </div>
                  <p className="text-sm font-extrabold text-gray-900">
                    ₹{order.totalPayable}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onReorder(order.items)}
                  className="w-full py-2 bg-blue-50 text-blue-700 font-bold text-xs rounded-xl hover:bg-blue-700 hover:text-white transition-colors cursor-pointer"
                >
                  Reorder Items
                </button>
              </div>
            ))
          )}
        </main>
      </div>

      <BottomNav activeTab="orders" onChangeTab={onChangeTab} />
    </div>
  );
}