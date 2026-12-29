import { useState } from 'react';
import { User, MapPin, Phone, LogOut, Check, Pencil } from 'lucide-react';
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

  const handleSave = (e) => {
    e.preventDefault();
    if (!draftLine.trim()) return;
    onUpdateAddress({
      label: draftLabel.trim() || 'Home',
      line: draftLine.trim(),
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div className="pb-6">
        <header className="bg-white px-4 py-4 border-b border-gray-100 sticky top-0 z-30">
          <h1 className="text-lg font-bold text-gray-900">My Profile</h1>
        </header>

        <main className="p-4 space-y-4">
          {/* User Card */}
          <section className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100 flex items-center gap-3.5">
            <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
              <User className="w-7 h-7 text-blue-700" />
            </div>
            <div>
              <p className="text-base font-bold text-gray-900">Krishnan Stores User</p>
              <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                <Phone className="w-3.5 h-3.5" /> +91 {phone || '98765 43210'}
              </p>
            </div>
          </section>

          {/* Saved Delivery Address */}
          <section className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-700" /> Saved Address
              </h2>
              {!isEditing && (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="text-xs font-semibold text-blue-700 flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
              )}
            </div>

            {!isEditing ? (
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs font-bold text-gray-900">{address.label}</p>
                <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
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
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl outline-none focus:border-blue-600"
                />
                <textarea
                  rows={3}
                  value={draftLine}
                  onChange={(e) => setDraftLine(e.target.value)}
                  placeholder="Full delivery address"
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl outline-none focus:border-blue-600 resize-none"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Save Address
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftLabel(address.label);
                      setDraftLine(address.line);
                      setIsEditing(false);
                    }}
                    className="px-4 py-2 bg-gray-100 text-gray-700 text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </section>

          {/* Logout */}
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-3 bg-red-50 text-red-600 font-bold text-sm rounded-2xl border border-red-100 flex items-center justify-center gap-2 hover:bg-red-100 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" /> Log Out
          </button>
        </main>
      </div>

      <BottomNav activeTab="profile" onChangeTab={onChangeTab} />
    </div>
  );
}