import { ArrowLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/mockData';
import BottomNav from '../components/BottomNav';

export default function CategoriesScreen({ onSelectCategory, onChangeTab }) {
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
              All Categories
            </h1>
            <p className="text-xs text-slate-500">
              {CATEGORIES.length} aisles · {PRODUCTS.length} essentials
            </p>
          </div>
        </header>

        <main className="p-4 grid grid-cols-2 gap-3">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-xs text-left hover:border-blue-500/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between h-28"
              >
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                    {count} items
                  </span>
                  <p className="text-sm font-bold text-slate-900 mt-2 leading-snug">
                    {cat.name}
                  </p>
                </div>
                <p className="text-[11px] font-semibold text-blue-600 flex items-center gap-0.5">
                  Browse <ChevronRight className="w-3.5 h-3.5" />
                </p>
              </button>
            );
          })}
        </main>
      </div>

      <BottomNav activeTab="categories" onChangeTab={onChangeTab} />
    </div>
  );
}