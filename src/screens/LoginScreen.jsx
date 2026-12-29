import { useState } from 'react';
import { ShoppingCart, Truck, Award, ShieldCheck } from 'lucide-react';

export default function LoginScreen({ onContinue }) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');

    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    onContinue(cleaned);
  };

  return (
    <div className="min-h-screen bg-amber-50/40 flex flex-col justify-between p-6">
      {/* Header & Brand Logo */}
      <div className="flex flex-col items-center text-center mt-8">
        <div className="w-16 h-16 bg-blue-700 rounded-2xl flex items-center justify-center shadow-md mb-3">
          <ShoppingCart className="w-9 h-9 text-white" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">
          <span className="text-blue-700">Krishnan</span>{' '}
          <span className="text-orange-600">Stores</span>
        </h1>

        <p className="mt-6 text-2xl font-bold text-gray-900 leading-snug">
          Get started with <br /> Krishnan Stores
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Groceries, daily essentials &amp; more delivered to your doorstep.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full space-y-4 my-6">
        <div>
          <div className="flex items-center border-2 border-gray-200 focus-within:border-blue-600 rounded-xl bg-white overflow-hidden transition-colors">
            <span className="px-3.5 py-3 text-gray-700 font-semibold border-r border-gray-200 bg-gray-50">
              +91
            </span>
            <input
              type="tel"
              maxLength={10}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/\D/g, ''));
                if (error) setError('');
              }}
              placeholder="Enter mobile number"
              className="w-full px-3.5 py-3 text-gray-900 outline-none text-base"
            />
          </div>
          {error && <p className="mt-1.5 text-xs text-red-600 font-medium">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 active:scale-[0.99] text-white font-semibold rounded-xl shadow-md transition-all cursor-pointer"
        >
          Continue
        </button>
      </form>

      {/* Value Props */}
      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200 text-center">
        <div className="flex flex-col items-center gap-1.5">
          <Truck className="w-6 h-6 text-amber-500" />
          <span className="text-xs font-semibold text-gray-700 leading-tight">
            Fast<br />Delivery
          </span>
        </div>
        <div className="flex flex-col items-center gap-1.5 border-x border-gray-200">
          <Award className="w-6 h-6 text-amber-500" />
          <span className="text-xs font-semibold text-gray-700 leading-tight">
            Quality<br />Products
          </span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <ShieldCheck className="w-6 h-6 text-amber-500" />
          <span className="text-xs font-semibold text-gray-700 leading-tight">
            Secure &amp;<br />Reliable
          </span>
        </div>
      </div>
    </div>
  );
}