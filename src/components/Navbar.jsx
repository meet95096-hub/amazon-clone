import React, { useState } from 'react';
import { Search, MapPin, ShoppingCart, Menu, ChevronDown, Sun, Moon, LogIn, User, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../data';

export default function Navbar({
  cartCount,
  onCartClick,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onLogoClick,
  onMenuClick,
  theme,
  toggleTheme,
  deliveryZip,
  setDeliveryZip,
  user,
  setUser,
  onOpenOrders
}) {
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [tempZip, setTempZip] = useState(deliveryZip);
  const [showAccountDropdown, setShowAccountDropdown] = useState(false);

  const handleZipSubmit = (e) => {
    e.preventDefault();
    if (tempZip.trim()) {
      setDeliveryZip(tempZip);
      setShowLocationPopup(false);
    }
  };

  const toggleLogin = () => {
    if (user) {
      setUser(null);
    } else {
      setUser({ name: 'Alex Johnson', email: 'alex@example.com' });
    }
    setShowAccountDropdown(false);
  };

  return (
    <header className="navbar-container" style={{ position: 'sticky', top: 0, zIndex: 100, display: 'flex', flexDirection: 'column' }}>
      {/* Top Navbar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'var(--background-nav)',
        color: 'var(--text-light)',
        padding: '10px 16px',
        gap: '16px',
        flexWrap: 'wrap'
      }}>
        {/* Amazon Logo */}
        <div 
          onClick={onLogoClick} 
          className="hover-glow" 
          style={{
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 'var(--border-radius-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: '2px'
          }}
        >
          <span style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.5px' }}>
            amazon<span style={{ color: 'var(--amazon-yellow)' }}>.clone</span>
          </span>
        </div>

        {/* Location Selector */}
        <div 
          className="hover-glow"
          onClick={() => setShowLocationPopup(!showLocationPopup)}
          style={{
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 'var(--border-radius-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            position: 'relative',
            userSelect: 'none'
          }}
        >
          <MapPin size={20} style={{ color: 'var(--amazon-yellow)', marginTop: '8px' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '11px', color: '#ccc' }}>Deliver to</span>
            <span style={{ fontSize: '14px', fontWeight: 'bold' }}>ZIP {deliveryZip}</span>
          </div>

          {showLocationPopup && (
            <div 
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
              style={{
                position: 'absolute',
                top: '50px',
                left: '0',
                width: '280px',
                padding: '16px',
                borderRadius: 'var(--border-radius-md)',
                color: 'var(--text-primary)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 110,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <h4 style={{ fontWeight: '600', fontSize: '15px' }}>Choose your location</h4>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Delivery options and speeds may vary for different ZIP codes.
              </p>
              <form onSubmit={handleZipSubmit} style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  maxLength="5"
                  pattern="\d{5}"
                  value={tempZip}
                  onChange={(e) => setTempZip(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 5-digit ZIP"
                  style={{
                    flex: 1,
                    padding: '6px 12px',
                    borderRadius: 'var(--border-radius-sm)',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--background-card)',
                    color: 'var(--text-primary)'
                  }}
                />
                <button type="submit" className="yellow-button" style={{ padding: '6px 14px', fontSize: '12px' }}>
                  Apply
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div style={{
          display: 'flex',
          flex: 1,
          alignItems: 'stretch',
          height: '40px',
          borderRadius: 'var(--border-radius-sm)',
          overflow: 'hidden',
          minWidth: '280px'
        }}>
          {/* Category Dropdown */}
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{
              backgroundColor: '#f3f3f3',
              color: '#333',
              border: 'none',
              padding: '0 12px',
              cursor: 'pointer',
              borderRight: '1px solid #ddd',
              fontSize: '13px',
              outline: 'none',
              borderTopLeftRadius: 'var(--border-radius-sm)',
              borderBottomLeftRadius: 'var(--border-radius-sm)'
            }}
          >
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          {/* Search Input */}
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Amazon products..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              padding: '0 12px',
              fontSize: '15px',
              backgroundColor: '#ffffff',
              color: '#111'
            }}
          />

          {/* Search Button */}
          <button 
            style={{
              backgroundColor: 'var(--amazon-yellow)',
              padding: '0 16px',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderTopRightRadius: 'var(--border-radius-sm)',
              borderBottomRightRadius: 'var(--border-radius-sm)'
            }}
            className="search-btn"
          >
            <Search size={20} style={{ color: 'var(--amazon-navy-dark)' }} />
          </button>
        </div>

        {/* Dark Mode Toggle */}
        <button 
          onClick={toggleTheme}
          className="hover-glow"
          style={{
            padding: '8px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-light)',
            cursor: 'pointer'
          }}
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} style={{ color: 'var(--amazon-yellow)' }} />}
        </button>

        {/* Account Menu (Simulated Login) */}
        <div 
          className="hover-glow"
          onMouseEnter={() => setShowAccountDropdown(true)}
          onMouseLeave={() => setShowAccountDropdown(false)}
          style={{
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 'var(--border-radius-sm)',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative'
          }}
        >
          <span style={{ fontSize: '11px', color: '#ccc' }}>
            Hello, {user ? user.name.split(' ')[0] : 'sign in'}
          </span>
          <span style={{ fontSize: '14px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '2px' }}>
            Account & Lists <ChevronDown size={14} />
          </span>

          {showAccountDropdown && (
            <div 
              className="glass-panel"
              style={{
                position: 'absolute',
                top: '40px',
                right: '0',
                width: '260px',
                padding: '16px',
                borderRadius: 'var(--border-radius-md)',
                color: 'var(--text-primary)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 110,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                animation: 'scaleUp 0.15s ease-out'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                {!user ? (
                  <>
                    <button 
                      onClick={toggleLogin} 
                      className="yellow-button" 
                      style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                      <LogIn size={16} /> Sign In
                    </button>
                    <span style={{ fontSize: '11px', marginTop: '6px', color: 'var(--text-secondary)' }}>
                      New customer? <span style={{ color: 'var(--amazon-orange)', textDecoration: 'underline' }}>Start here.</span>
                    </span>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '8px', color: 'var(--amazon-orange)' }}>
                      <User size={18} />
                      <span style={{ fontWeight: '600' }}>{user.name}</span>
                    </div>
                    <span style={{ fontSize: '11px', display: 'block', color: 'var(--text-secondary)', marginBottom: '8px' }}>{user.email}</span>
                    <button 
                      onClick={toggleLogin} 
                      className="outline-button" 
                      style={{ width: '100%', padding: '6px 12px', fontSize: '13px' }}
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
                <span style={{ fontWeight: '600', fontSize: '14px', marginBottom: '4px' }}>Your Lists</span>
                <span className="hover-underline" style={{ cursor: 'pointer' }}>Create a List</span>
                <span className="hover-underline" style={{ cursor: 'pointer' }}>Find a Gift</span>
              </div>
            </div>
          )}
        </div>

        {/* Orders Link */}
        <div 
          className="hover-glow"
          onClick={onOpenOrders}
          style={{
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 'var(--border-radius-sm)',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <span style={{ fontSize: '11px', color: '#ccc' }}>Returns</span>
          <span style={{ fontSize: '14px', fontWeight: 'bold' }}>& Orders</span>
        </div>

        {/* Shopping Cart Button */}
        <div 
          onClick={onCartClick}
          className="hover-glow"
          style={{
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 'var(--border-radius-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            position: 'relative'
          }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <ShoppingCart size={28} />
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '6px',
              backgroundColor: 'var(--amazon-orange)',
              color: 'var(--amazon-navy-dark)',
              fontSize: '13px',
              fontWeight: 'bold',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 1px 2px rgba(0,0,0,0.2)'
            }}>
              {cartCount}
            </span>
          </div>
          <span style={{ fontSize: '14px', fontWeight: 'bold', alignSelf: 'flex-end', paddingBottom: '3px' }}>Cart</span>
        </div>
      </div>

      {/* Sub-Navigation Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'var(--background-subnav)',
        color: 'var(--text-light)',
        padding: '6px 16px',
        fontSize: '14px',
        fontWeight: '500',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        gap: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Hamburger Menu Trigger */}
          <div 
            onClick={onMenuClick}
            className="hover-glow"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: 'var(--border-radius-sm)'
            }}
          >
            <Menu size={18} />
            <span style={{ fontWeight: 'bold' }}>All</span>
          </div>

          <span className="hover-glow" style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 'var(--border-radius-sm)' }} onClick={() => setSelectedCategory('all')}>Today's Deals</span>
          <span className="hover-glow" style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 'var(--border-radius-sm)' }} onClick={() => setSelectedCategory('electronics')}>Electronics</span>
          <span className="hover-glow" style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 'var(--border-radius-sm)' }} onClick={() => setSelectedCategory('fashion')}>Fashion</span>
          <span className="hover-glow" style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 'var(--border-radius-sm)' }} onClick={() => setSelectedCategory('home')}>Home & Kitchen</span>
          <span className="hover-glow" style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 'var(--border-radius-sm)' }} onClick={() => setSelectedCategory('beauty')}>Beauty & Personal Care</span>
          <span className="hover-glow" style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 'var(--border-radius-sm)' }} onClick={() => setSelectedCategory('books')}>Books</span>
        </div>

        <div style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--amazon-yellow)' }} className="hide-mobile">
          Free Shipping on orders over $35!
        </div>
      </div>

      {/* Styled utilities for navbar hover effects */}
      <style>{`
        .hover-glow:hover {
          outline: 1px solid var(--text-light);
          outline-offset: -1px;
        }
        .hover-underline:hover {
          text-decoration: underline;
        }
        @media (max-width: 768px) {
          .hide-mobile {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
