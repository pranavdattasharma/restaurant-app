import { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import MainMenu from './components/MainMenu';
import Cart from './components/Cart';
import Payment from './components/Payment';
import { supabase } from './supabaseClient';
import OrderHistory from './components/OrderHistory';
import Wallet from './components/Wallet';
import './styles/App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);     // { id, email }
  const [cart, setCart] = useState([]);
  const [wallet, setWallet] = useState(0);    // integer
  const [orders, setOrders] = useState([]);   // array

  // ----------- PERSISTENT AUTH & Initial fetch ------------
  useEffect(() => {
    const getCurrentSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email });
        setCurrentPage('menu');
        fetchOrders(session.user.id);
        fetchWallet(session.user.id);
      }
    };
    getCurrentSession();

    // Listen for auth state changes (login/logout)
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setUser({ id: session.user.id, email: session.user.email });
          setCurrentPage('menu');
          fetchOrders(session.user.id);
          fetchWallet(session.user.id);
        } else {
          setUser(null);
          setOrders([]);
          setWallet(0);
          setCurrentPage('login');
          setCart([]);
        }
      }
    );

    // Cleanup listener on unmount
    return () => {
      authListener?.subscription?.unsubscribe?.();
    };
  }, []);

  // ----------- Supabase ORDER fetch ------------
  const fetchOrders = async (userId) => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    setOrders(!error ? data || [] : []);
    if (error) console.error('Error fetching orders:', error.message);
  };

  // ----------- Supabase WALLET fetch/create ------------
  const fetchWallet = async (userId) => {
    const { data, error } = await supabase
      .from('wallets')
      .select('balance')
      .eq('user_id', userId)
      .single();
    if (!error && data) {
      setWallet(data.balance);
    } else if (!data && !error) {
      // No wallet row yet? Create one!
      const { error: insertError } = await supabase
        .from('wallets')
        .insert([{ user_id: userId, balance: 0 }]);
      if (!insertError) setWallet(0);
    } else {
      setWallet(0);
      if (error) console.error('Error fetching wallet:', error.message);
    }
  };

  // ----------- LOGIN (from Auth callback) ------------
  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('menu');
    fetchOrders(userData.id);
    fetchWallet(userData.id);
  };

  // ----------- LOGOUT (calls Supabase signOut) ------------
  const handleLogout = async () => {
    await supabase.auth.signOut();
    // Everything else handled by auth state listener
  };

  // ----------- CART management ------------
  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const updateCartItem = (id, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  // ----------- ADD MONEY (update wallet in Supabase) ------------
  const addMoney = async () => {
    if (!user) return;
    const newWallet = wallet + 100;
    const { error } = await supabase
      .from('wallets')
      .update({ balance: newWallet })
      .eq('user_id', user.id);
    if (!error) setWallet(newWallet);
  };

  // ----------- PAYMENT (deduct wallet, insert order) -----------
  const processPayment = async (totalAmount) => {
    if (wallet >= totalAmount && user) {
      // Deduct wallet FIRST
      const newWallet = wallet - totalAmount;
      const { error: walletError } = await supabase
        .from('wallets')
        .update({ balance: newWallet })
        .eq('user_id', user.id);
      if (walletError) {
        alert('Failed to deduct wallet: ' + walletError.message);
        return false;
      }
      setWallet(newWallet);

      // Create order object and insert WITHOUT 'id' so DB auto-generates it
      const newOrder = {
        user_id: user.id,               // logged-in user UUID from Supabase Auth
        items: cart,                   // Your current cart data
        total: totalAmount,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        created_at: new Date().toISOString()
      };

      const { error } = await supabase.from('orders').insert([newOrder]);
      if (error) {
        alert('Failed to place order: ' + error.message);
        return false;
      } else {
        alert('Order placed successfully!');
      }

      // Clear cart and refresh orders
      setCart([]);
      fetchOrders(user.id);

      return true;
    }
    return false;
  };

  // ----------- Render Pages ------------
  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage('signup')} />;
      case 'signup':
        return <Signup onSignup={handleLogin} onSwitchToLogin={() => setCurrentPage('login')} />;
      case 'menu':
        return <MainMenu onAddToCart={addToCart} />;
      case 'cart':
        return (
          <Cart
            cart={cart}
            onUpdateItem={updateCartItem}
            onGoToPayment={() => setCurrentPage('payment')}
          />
        );
      case 'payment':
        return (
          <Payment
            cart={cart}
            wallet={wallet}
            onProcessPayment={processPayment}
            onBack={() => setCurrentPage('cart')}
            onSuccess={() => setCurrentPage('menu')}
          />
        );
      case 'orders':
        return <OrderHistory orders={orders} />;
      default:
        return <MainMenu onAddToCart={addToCart} />;
    }
  };


  if (!user) {
    return (
      <div className="app">
        {renderPage()}
      </div>
    );
  }


  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 onClick={() => setCurrentPage('menu')}>🍽️ Pranav&apos;s Restaurant</h1>
          <div className="header-right">
            <Wallet wallet={wallet} onAddMoney={addMoney} />
            <div className="nav-buttons">
              <button
                className={`nav-btn ${currentPage === 'menu' ? 'active' : ''}`}
                onClick={() => setCurrentPage('menu')}
              >
                Menu
              </button>
              <button
                className={`nav-btn ${currentPage === 'cart' ? 'active' : ''}`}
                onClick={() => setCurrentPage('cart')}
              >
                Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
              </button>
              <button
                className={`nav-btn ${currentPage === 'orders' ? 'active' : ''}`}
                onClick={() => setCurrentPage('orders')}
              >
                Orders
              </button>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="app-main">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;