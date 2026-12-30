import { useState, useEffect } from 'react';
import { DEFAULT_ADDRESS } from './data/mockData';
import LoginScreen from './screens/LoginScreen';
import OtpModal from './components/OtpModal';
import HomeScreen from './screens/HomeScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import OrderSuccess from './screens/OrderSuccess';
import OrdersScreen from './screens/OrdersScreen';
import OffersScreen from './screens/OffersScreen';
import CategoriesScreen from './screens/CategoriesScreen';
import ProfileScreen from './screens/ProfileScreen';

const STORAGE_KEY = 'krishnan_stores_state';

export default function App() {
  const saved = (() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  })();

  const [screen, setScreen] = useState(saved.phone ? 'home' : 'login');
  const [phone, setPhone] = useState(saved.phone || '');
  const [showOtp, setShowOtp] = useState(false);
  const [address, setAddress] = useState(saved.address || DEFAULT_ADDRESS);
  const [orders, setOrders] = useState(saved.orders || []);
  const [cart, setCart] = useState(saved.cart || {});
  const [lastOrder, setLastOrder] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ phone, address, cart, orders })
    );
  }, [phone, address, cart, orders]);

  const handleContinueFromLogin = (mobileNumber) => {
    setPhone(mobileNumber);
    setShowOtp(true);
  };

  const handleOtpVerified = () => {
    setShowOtp(false);
    setScreen('home');
  };

  const handleUpdateCart = (productId, delta) => {
    setCart((prev) => {
      const nextQty = (prev[productId] || 0) + delta;
      if (nextQty <= 0) {
        const updated = { ...prev };
        delete updated[productId];
        return updated;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const handlePlaceOrder = (orderDetails) => {
    const newOrder = {
      id: `KS${Math.floor(10000000 + Math.random() * 90000000)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      }),
      status: 'Confirmed',
      items: { ...cart },
      ...orderDetails,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setCart({});
    setScreen('success');
  };

  const handleReorder = (items) => {
    setCart(items || {});
    setScreen('checkout');
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setScreen('home');
  };

  const handleChangeTab = (tab) => {
    if (tab === 'home') {
      setSelectedCategory('all');
    }
    setScreen(tab);
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPhone('');
    setCart({});
    setOrders([]);
    setAddress(DEFAULT_ADDRESS);
    setSelectedCategory('all');
    setScreen('login');
  };

  return (
    <div className="min-h-screen bg-slate-300/70 flex justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-[#EEF2F6] shadow-2xl relative overflow-x-hidden">
        {screen === 'login' && (
          <LoginScreen onContinue={handleContinueFromLogin} />
        )}

        {showOtp && (
          <OtpModal
            phone={phone}
            onClose={() => setShowOtp(false)}
            onVerified={handleOtpVerified}
          />
        )}

        {screen === 'home' && (
          <HomeScreen
            cart={cart}
            address={address}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onUpdateCart={handleUpdateCart}
            onGoToCheckout={() => setScreen('checkout')}
            onChangeTab={handleChangeTab}
          />
        )}

        {screen === 'categories' && (
          <CategoriesScreen
            onSelectCategory={handleSelectCategory}
            onChangeTab={handleChangeTab}
          />
        )}

        {screen === 'offers' && (
          <OffersScreen
            cart={cart}
            onUpdateCart={handleUpdateCart}
            onChangeTab={handleChangeTab}
          />
        )}

        {screen === 'orders' && (
          <OrdersScreen
            orders={orders}
            onChangeTab={handleChangeTab}
            onReorder={handleReorder}
          />
        )}

        {screen === 'profile' && (
          <ProfileScreen
            phone={phone}
            address={address}
            onUpdateAddress={setAddress}
            onLogout={handleLogout}
            onChangeTab={handleChangeTab}
          />
        )}

        {screen === 'checkout' && (
          <CheckoutScreen
            cart={cart}
            address={address}
            onUpdateCart={handleUpdateCart}
            onBack={() => setScreen('home')}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {screen === 'success' && lastOrder && (
          <OrderSuccess
            order={lastOrder}
            address={address}
            onTrackOrder={() => setScreen('orders')}
            onContinueShopping={() => setScreen('home')}
            onChangeTab={handleChangeTab}
          />
        )}
      </div>
    </div>
  );
}