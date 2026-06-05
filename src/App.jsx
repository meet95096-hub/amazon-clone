import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HeroCarousel from './components/HeroCarousel';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';
import { PRODUCTS, CATEGORIES } from './data';
import { ShoppingBag, ChevronRight, X, Heart, Star } from 'lucide-react';

export default function App() {
  // Global States
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [deliveryZip, setDeliveryZip] = useState('10001');
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [orderHistory, setOrderHistory] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  // Handle Theme Setting
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Toast message trigger helper
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  // Shopping Cart Actions
  const handleAddToCart = (product, details = null) => {
    const qty = details ? details.quantity : 1;
    const color = details ? details.selectedColor : (product.specs && product.specs['Color'] ? product.specs['Color'] : 'Default');
    const size = details ? details.selectedSize : 'Standard';

    setCart(prevCart => {
      // Check if product with same custom selections already in cart
      const existingIdx = prevCart.findIndex(
        item => item.id === product.id && item.selectedColor === color && item.selectedSize === size
      );

      if (existingIdx > -1) {
        const newCart = [...prevCart];
        newCart[existingIdx] = {
          ...newCart[existingIdx],
          quantity: newCart[existingIdx].quantity + qty
        };
        showToast(`Updated quantity of ${product.title.slice(0, 20)}... in Cart!`);
        return newCart;
      } else {
        showToast(`Added ${product.title.slice(0, 20)}... to Cart!`);
        return [...prevCart, { ...product, quantity: qty, selectedColor: color, selectedSize: size }];
      }
    });
  };

  const handleUpdateQuantity = (cartItem, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(cartItem);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === cartItem.id &&
        item.selectedColor === cartItem.selectedColor &&
        item.selectedSize === cartItem.selectedSize
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveFromCart = (cartItem) => {
    setCart(prevCart =>
      prevCart.filter(
        item => !(
          item.id === cartItem.id &&
          item.selectedColor === cartItem.selectedColor &&
          item.selectedSize === cartItem.selectedSize
        )
      )
    );
    showToast(`Removed ${cartItem.title.slice(0, 20)}... from Cart.`);
  };

  const handleOrderComplete = () => {
    // Save items to order history
    const newOrder = {
      id: `AMZ-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: [...cart],
      total: cart.reduce((tot, item) => tot + item.price * item.quantity, 0) * 1.08
    };

    setOrderHistory(prev => [newOrder, ...prev]);
    setCart([]);
    showToast('Your order was placed successfully!');
  };

  // Filter Products based on Search Query and Category
  const getFilteredProducts = () => {
    return PRODUCTS.filter(prod => {
      const matchesCategory = selectedCategory === 'all' || prod.category === selectedCategory;
      const matchesSearch = prod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            prod.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  const filteredProducts = getFilteredProducts();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Group products by category for landing page showcase
  const categoryProducts = (catId) => PRODUCTS.filter(p => p.category === catId).slice(0, 4);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      {/* Toast Notification */}
      {toastMessage && (
        <div 
          className="glass-panel"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            backgroundColor: 'var(--amazon-navy-dark)',
            color: 'var(--text-light)',
            padding: '12px 24px',
            borderRadius: 'var(--border-radius-md)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 300,
            fontSize: '14px',
            fontWeight: '600',
            border: '2px solid var(--amazon-yellow)',
            animation: 'scaleUp 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <ShoppingBag size={16} style={{ color: 'var(--amazon-yellow)' }} />
          {toastMessage}
        </div>
      )}

      {/* Navigation Headers */}
      <Navbar 
        cartCount={cartCount}
        onCartClick={() => setCartDrawerOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onLogoClick={() => {
          setSelectedCategory('all');
          setSearchQuery('');
        }}
        onMenuClick={() => setSidebarOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
        deliveryZip={deliveryZip}
        setDeliveryZip={setDeliveryZip}
        user={user}
        setUser={setUser}
        onOpenOrders={() => setShowOrderHistory(true)}
      />

      {/* Sidebar Drawer */}
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        setSelectedCategory={setSelectedCategory}
        user={user}
        setUser={setUser}
      />

      {/* Main Content Area */}
      <main style={{ flex: 1, paddingBottom: '40px' }}>
        {/* If searching or filtering: Show Results Grid */}
        {searchQuery || selectedCategory !== 'all' ? (
          <div className="container" style={{ marginTop: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                  Showing {filteredProducts.length} of {PRODUCTS.length} results
                  {selectedCategory !== 'all' && ` in "${CATEGORIES.find(c => c.id === selectedCategory)?.name}"`}
                </span>
                {searchQuery && (
                  <h2 style={{ fontSize: '20px', fontWeight: '800', marginTop: '4px' }}>
                    Search results for "{searchQuery}"
                  </h2>
                )}
              </div>
              <button 
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="outline-button"
                style={{ fontSize: '13px' }}
              >
                Clear Filters
              </button>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px', borderRadius: 'var(--border-radius-lg)', marginTop: '20px' }}>
                <ShoppingBag size={48} style={{ color: 'var(--text-secondary)', opacity: 0.3, marginBottom: '16px' }} />
                <h3>No products found</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
                  Try checking your spelling, choosing a different category, or removing search filters.
                </p>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '24px',
                marginTop: '16px'
              }}>
                {filteredProducts.map(prod => (
                  <ProductCard 
                    key={prod.id}
                    product={prod}
                    onProductClick={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Homepage Mode */
          <>
            {/* Promo Carousel */}
            <HeroCarousel setSelectedCategory={setSelectedCategory} />

            {/* Content Container (overlaps carousel slightly) */}
            <div className="container" style={{ position: 'relative', marginTop: '-60px', zIndex: 5, display: 'flex', flexDirection: 'column', gap: '28px' }}>
              
              {/* Category Showcase Grid (2x2 Multi-cards) */}
              <div className="grid-showcase" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '20px'
              }}>
                {/* Showcase 1: Electronics */}
                <div className="glass-panel" style={{ padding: '20px', borderRadius: 'var(--border-radius-lg)', display: 'flex', flexDirection: 'column', height: '420px', boxShadow: 'var(--shadow-md)' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '16px' }}>Electronics & Smart Gadgets</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', flex: 1 }}>
                    {categoryProducts('electronics').map(p => (
                      <div 
                        key={p.id} 
                        onClick={() => setSelectedProduct(p)}
                        style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                      >
                        <div style={{ width: '100%', height: '100px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px' }}>
                          <img src={p.image} alt={p.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <span style={{ fontSize: '11px', fontWeight: '500', marginTop: '6px', textAlign: 'center', height: '32px', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                          {p.title}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setSelectedCategory('electronics')}
                    style={{ color: 'var(--amazon-orange-hover)', fontWeight: 'bold', fontSize: '13px', marginTop: '16px', display: 'flex', alignItems: 'center', alignSelf: 'flex-start' }}
                  >
                    Shop All Electronics <ChevronRight size={14} />
                  </button>
                </div>

                {/* Showcase 2: Fashion */}
                <div className="glass-panel" style={{ padding: '20px', borderRadius: 'var(--border-radius-lg)', display: 'flex', flexDirection: 'column', height: '420px', boxShadow: 'var(--shadow-md)' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '16px' }}>Trending Fashion & Apparel</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', flex: 1 }}>
                    {categoryProducts('fashion').map(p => (
                      <div 
                        key={p.id} 
                        onClick={() => setSelectedProduct(p)}
                        style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                      >
                        <div style={{ width: '100%', height: '100px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px' }}>
                          <img src={p.image} alt={p.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <span style={{ fontSize: '11px', fontWeight: '500', marginTop: '6px', textAlign: 'center', height: '32px', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                          {p.title}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setSelectedCategory('fashion')}
                    style={{ color: 'var(--amazon-orange-hover)', fontWeight: 'bold', fontSize: '13px', marginTop: '16px', display: 'flex', alignItems: 'center', alignSelf: 'flex-start' }}
                  >
                    Browse Fashion Deals <ChevronRight size={14} />
                  </button>
                </div>

                {/* Showcase 3: Home & Living */}
                <div className="glass-panel" style={{ padding: '20px', borderRadius: 'var(--border-radius-lg)', display: 'flex', flexDirection: 'column', height: '420px', boxShadow: 'var(--shadow-md)' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '16px' }}>Home Comforts & Kitchen</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', flex: 1 }}>
                    {categoryProducts('home').map(p => (
                      <div 
                        key={p.id} 
                        onClick={() => setSelectedProduct(p)}
                        style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                      >
                        <div style={{ width: '100%', height: '100px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px' }}>
                          <img src={p.image} alt={p.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        </div>
                        <span style={{ fontSize: '11px', fontWeight: '500', marginTop: '6px', textAlign: 'center', height: '32px', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                          {p.title}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setSelectedCategory('home')}
                    style={{ color: 'var(--amazon-orange-hover)', fontWeight: 'bold', fontSize: '13px', marginTop: '16px', display: 'flex', alignItems: 'center', alignSelf: 'flex-start' }}
                  >
                    See Kitchen Essentials <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              {/* Horizontal Shelf Category: Today's Lightning Deals */}
              <div className="glass-panel" style={{ padding: '24px', borderRadius: 'var(--border-radius-lg)', display: 'flex', flexDirection: 'column', gap: '16px', boxShadow: 'var(--shadow-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: '800' }}>Lightning Deals & Top Discounts</h3>
                  <span style={{ fontSize: '13px', color: 'var(--amazon-orange-hover)', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => setSelectedCategory('electronics')}>
                    See all deals
                  </span>
                </div>
                {/* Horizontal Scroll Shelf */}
                <div style={{
                  display: 'flex',
                  gap: '16px',
                  overflowX: 'auto',
                  paddingBottom: '10px'
                }}>
                  {PRODUCTS.filter(p => p.badge).map(p => (
                    <ProductCard 
                      key={p.id}
                      product={p}
                      type="shelf"
                      onProductClick={setSelectedProduct}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>

              {/* Grid: Explore All Products Section */}
              <div style={{ marginTop: '12px' }}>
                <h3 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '20px' }}>Explore Our Complete Collection</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '24px'
                }}>
                  {PRODUCTS.map(prod => (
                    <ProductCard 
                      key={prod.id}
                      product={prod}
                      onProductClick={setSelectedProduct}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>

            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Active Shopping Cart Drawer */}
      <CartDrawer 
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cart={cart}
        updateQuantity={handleUpdateQuantity}
        removeFromCart={handleRemoveFromCart}
        onCheckout={() => {
          setCartDrawerOpen(false);
          setCheckoutModalOpen(true);
        }}
      />

      {/* Checkout Simulator Modal */}
      <CheckoutModal 
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        cart={cart}
        onOrderComplete={handleOrderComplete}
      />

      {/* Mock Orders List Modal */}
      {showOrderHistory && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 250,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div onClick={() => setShowOrderHistory(false)} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(3px)' }} />
          <div 
            className="glass-panel"
            style={{
              position: 'relative',
              width: '600px',
              maxWidth: '100%',
              maxHeight: '80vh',
              backgroundColor: 'var(--background-card)',
              color: 'var(--text-primary)',
              borderRadius: 'var(--border-radius-lg)',
              padding: '24px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              animation: 'scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              zIndex: 260
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '800' }}>Your Simulated Order History</h2>
              <button onClick={() => setShowOrderHistory(false)} style={{ padding: '6px', borderRadius: '50%', backgroundColor: 'var(--background-base)' }}><X size={18} /></button>
            </div>

            {orderHistory.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
                <ShoppingBag size={48} style={{ opacity: 0.2, margin: '0 auto 12px auto' }} />
                <p>No orders placed yet. Simulate checkout to see items here!</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {orderHistory.map(ord => (
                  <div key={ord.id} style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-md)', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: 'var(--background-base)', padding: '10px 16px', fontSize: '12px', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <span style={{ color: 'var(--text-secondary)', display: 'block' }}>ORDER PLACED</span>
                        <span style={{ fontWeight: '600' }}>{ord.date}</span>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-secondary)', display: 'block' }}>TOTAL</span>
                        <span style={{ fontWeight: '600' }}>${ord.total.toFixed(2)}</span>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-secondary)', display: 'block' }}>ORDER #</span>
                        <span style={{ fontWeight: '600' }}>{ord.id}</span>
                      </div>
                    </div>
                    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {ord.items.map((it, i) => (
                        <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <img src={it.image} alt={it.title} style={{ width: '40px', height: '40px', objectFit: 'contain', backgroundColor: '#fff', padding: '2px', borderRadius: 'var(--border-radius-sm)' }} />
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <span style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.title}</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Qty: {it.quantity} | Color: {it.selectedColor}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
