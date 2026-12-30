import { useState } from 'react';
import { Home, Grid, Tag, Package, User } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'categories', label: 'Categories', icon: Grid },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function BottomNav({ activeTab, onChangeTab }) {
  const [hoveredTab, setHoveredTab] = useState(null);

  const currentTab = hoveredTab ?? activeTab;
  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.id === currentTab)
  );

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 w-full max-w-md z-50 px-3 pointer-events-none">
      <nav
        onMouseLeave={() => setHoveredTab(null)}
        className="pointer-events-auto relative bg-[#18181b] rounded-full shadow-xl shadow-black/35 px-1.5 h-14 flex items-center justify-between overflow-hidden border border-white/10"
      >
        {/* Sliding curved blue arch */}
        <div className="absolute top-1 bottom-0 left-1.5 right-1.5 pointer-events-none">
          <div
            className="h-full w-1/5 transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          >
            <div className="mx-1 h-full rounded-t-[18px] border-t-2 border-x-2 border-blue-500 bg-gradient-to-b from-blue-500/20 to-transparent" />
          </div>
        </div>

        {/* Bottom glowing line */}
        <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-blue-500/70 to-transparent pointer-events-none" />

        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isHighlighted = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              onMouseEnter={() => setHoveredTab(tab.id)}
              className="relative z-10 flex flex-col items-center justify-center flex-1 h-full cursor-pointer"
            >
              <Icon
                className={`w-[18px] h-[18px] transition-colors duration-200 ${
                  isHighlighted
                    ? 'text-blue-400 stroke-[2.25]'
                    : 'text-zinc-400 stroke-[1.75]'
                }`}
              />
              <span
                className={`text-[10px] leading-none mt-1 transition-colors duration-200 ${
                  isHighlighted ? 'text-white font-semibold' : 'text-zinc-400'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}