import { useState } from 'react';
import {
  User,
  MapPin,
  Phone,
  LogOut,
  Check,
  Pencil,
  ArrowLeft,
  Package,
  Tag,
  Grid,
  Bell,
  Headphones,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function ProfileScreen({
  phone,
  address,
  onUpdateAddress,
  onLogout,
  onChangeTab,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftLabel, setDraftLabel] = useState(address.label);
  const [draftLine, setDraftLine] = useState(address.line);
  const [notificationsOn, setNotificationsOn] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    if (!draftLine.trim()) return;
    onUpdateAddress({
      label: draftLabel.trim() || 'Home',
      line: draftLine.trim(),
    });
    setIsEditing(false);
  };

  const handleBack = () => {
    if (isEditing) {
      setDraftLabel(address.label);
      setDraftLine(address.line);
      setIsEditing(false);
    } else {
      onChangeTab('home');
    }
  };

  return (
    <div className="min-h-screen bg-[#EEF2F6] flex flex-col justify-between pb-24">
      <div>
        <header className="bg-white/95 backdrop-blur-md px-4 py-4 border-b border-slate-200/70 sticky top-0 z-30 flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-800 cursor-pointer transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold text-slate-900">
            {isEditing ? 'Edit Address' : 'My Profile'}
          </h1>
        </header>

        <main className="p-4 space-y-4">
          {/* Dark User Card matching BottomNav */}
          <section className="relative overflow-hidden bg-gradient-to-br from-[#18181b] via-slate-900 to-slate-800 rounded-2xl p-4 shadow-lg shadow-slate-900/15 flex items-center gap-3.5">
            <div className="w-14 h-14 bg-blue-500/20 border border-blue-400/30 rounded-full flex items-center justify-center shrink-0">
              <User className="w-7 h-7 text-blue-400" />
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold text-white truncate">
                Krishnan Stores Member
              </p>
              <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                <Phone className="w-3.5 h-3.5 text-blue-400" /> +91 {phone || '98765 43210'}
              </p>
              <span className="inline-block mt-1.5 text-[10px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/25 px-2 py-0.5 rounded-full">
                Verified Customer
              </span>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'orders', label: 'My Orders', icon: Package, color: 'text-blue-600 bg-blue-50' },
              { id: 'offers', label: 'Offers', icon: Tag, color: 'text-emerald-600 bg-emerald-50' },
              { id: 'categories', label: 'Categories', icon: Grid, color: 'text-slate-700 bg-slate-100' },
            ].map(({ id, label, icon: Icon, color }) => (
              <button
                key={id}
                type="button"
                onClick={() => onChangeTab(id)}
                className="bg-white rounded-2xl p-3 border border-slate-200/70 shadow-xs flex flex-col items-center gap-1.5 hover:border-blue-500/40 transition-colors cursor-pointer"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-semibold text-slate-800">{label}</span>
              </button>
            ))}
          </section>

          {/* Saved Delivery Address */}
          <section className="bg-white rounded-2xl p-4 shadow-xs border border-slate-200/70 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-600" /> Saved Address
              </h2>
              {!isEditing && (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="text-xs font-semibold text-blue-600 flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
              )}
            </div>

            {!isEditing ? (
              <div className="bg-[#EEF2F6] rounded-xl p-3 border border-slate-200/70">
                <p className="text-xs font-bold text-slate-900">{address.label}</p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {address.line}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-2.5">
                <input
                  type="text"
                  value={draftLabel}
                  onChange={(e) => setDraftLabel(e.target.value)}
                  placeholder="Label (e.g. Home, Work)"
                  className="w-full px-3 py-2 text-xs bg-[#EEF2F6] border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-600"
                />
                <textarea
                  rows={3}
                  value={draftLine}
                  onChange={(e) => setDraftLine(e.target.value)}
                  placeholder="Full delivery address"
                  className="w-full px-3 py-2 text-xs bg-[#EEF2F6] border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-600 resize-none"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" /> Save Address
                  </button>
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-4 py-2.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Settings & Support */}
          <section className="bg-white rounded-2xl border border-slate-200/70 shadow-xs divide-y divide-slate-100 overflow-hidden">
            <button
              type="button"
              onClick={() => setNotificationsOn((prev) => !prev)}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">Order Alerts</p>
                  <p className="text-[11px] text-slate-500">SMS &amp; delivery status updates</p>
                </div>
              </div>
              <span
                className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                  notificationsOn ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
              </span>
            </button>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Headphones className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Customer Support</p>
                  <p className="text-[11px] text-slate-500">Open daily · 7:00 AM – 10:00 PM</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Terms &amp; Privacy</p>
                  <p className="text-[11px] text-slate-500">Krishnan Stores App v1.0</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          </section>

          {/* Logout */}
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-3 bg-white text-red-600 font-bold text-sm rounded-2xl border border-red-200 flex items-center justify-center gap-2 hover:bg-red-50 transition-colors cursor-pointer shadow-xs"
          >
            <LogOut className="w-4 h-4" /> Log Out
          </button>
        </main>
      </div>

      <BottomNav activeTab="profile" onChangeTab={onChangeTab} />
    </div>
  );
}