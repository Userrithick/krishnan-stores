import { useState } from 'react';
import {
  Package,
  Clock,
  CheckCircle2,
  Truck,
  MapPin,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import BottomNav from '../components/BottomNav';

export default function OrdersScreen({ orders, onChangeTab }) {
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const toggleOrder = (orderId) => {
    setExpandedOrderId((prev) => (prev === orderId ? null : orderId));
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
              My Orders
            </h1>
            <p className="text-xs text-slate-500">
              {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed
            </p>
          </div>
        </header>

        <main className="p-4 space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-200/70 shadow-xs">
              <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-800">No orders yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Place your first grocery order to track it here.
              </p>
              <button
                type="button"
                onClick={() => onChangeTab('home')}
                className="mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            orders.map((order) => {
              const isExpanded = expandedOrderId === order.id;
              const orderedItems = Object.entries(order.items || {})
                .map(([productId, qty]) => {
                  const product = PRODUCTS.find((p) => p.id === Number(productId));
                  return product ? { ...product, qty } : null;
                })
                .filter(Boolean);

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/70 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{order.id}</p>
                      <p className="text-[11px] text-slate-500">
                        {order.itemCount} items • {order.date}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200/60 text-[11px] font-bold rounded-full">
                      {order.status}
                    </span>
                  </div>

                  {/* Live Delivery Progress Bar */}
                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-semibold text-slate-400">
                    <div className="flex flex-col items-center gap-1 text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirmed</span>
                    </div>
                    <div className="flex-1 h-0.5 bg-emerald-500 mx-1" />
                    <div className="flex flex-col items-center gap-1 text-blue-600">
                      <Package className="w-4 h-4" />
                      <span>Packing</span>
                    </div>
                    <div className="flex-1 h-0.5 bg-slate-200 mx-1" />
                    <div className="flex flex-col items-center gap-1">
                      <Truck className="w-4 h-4" />
                      <span>On the way</span>
                    </div>
                    <div className="flex-1 h-0.5 bg-slate-200 mx-1" />
                    <div className="flex flex-col items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>Delivered</span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-amber-500" />
                    <span>Delivery Slot: Today, 2:00 PM – 4:00 PM</span>
                  </div>

                  {/* Expandable Order Details (No Payment Details) */}
                  {isExpanded && (
                    <div className="bg-[#EEF2F6] rounded-xl p-3 border border-slate-200/70 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Order Details
                      </p>
                      {orderedItems.length === 0 ? (
                        <p className="text-xs text-slate-500">No item details found.</p>
                      ) : (
                        <div className="divide-y divide-slate-200/70">
                          {orderedItems.map((item) => (
                            <div
                              key={item.id}
                              className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="text-xl shrink-0">{item.emoji}</span>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-slate-900 truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-[11px] text-slate-500">{item.unit}</p>
                                </div>
                              </div>
                              <span className="text-xs font-bold text-slate-700 shrink-0">
                                Qty: {item.qty}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleOrder(order.id)}
                    className="w-full py-2.5 bg-[#18181b] hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    {isExpanded ? (
                      <>
                        Hide Order Details <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        View Order Details <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </main>
      </div>

      <BottomNav activeTab="orders" onChangeTab={onChangeTab} />
    </div>
  );
}