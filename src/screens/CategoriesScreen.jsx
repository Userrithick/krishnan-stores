import { CATEGORIES } from '../data/mockData';
import BottomNav from '../components/BottomNav';

export default function CategoriesScreen({ onSelectCategory, onChangeTab }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <div className="pb-6">
        <header className="bg-white px-4 py-4 border-b border-gray-100 sticky top-0 z-30">
          <h1 className="text-lg font-bold text-gray-900">All Categories</h1>
        </header>

        <main className="p-4 grid grid-cols-2 gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`${cat.color} p-5 rounded-2xl border border-gray-100 text-left hover:shadow-md transition-all cursor-pointer`}
            >
              <p className="text-sm font-bold text-gray-900">{cat.name}</p>
              <p className="text-[11px] text-gray-500 mt-1">Tap to browse →</p>
            </button>
          ))}
        </main>
      </div>

      <BottomNav activeTab="categories" onChangeTab={onChangeTab} />
    </div>
  );
}