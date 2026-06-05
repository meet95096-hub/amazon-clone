import React from 'react';
import { X, Trash2, ShoppingBag, CreditCard, ChevronRight } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, updateQuantity, removeFromCart, onCheckout }) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 200,
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
      {/* Dark Overlay */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(3px)',
          animation: 'fadeIn 0.2s ease-out'
        }}
      />

      {/* Cart Panel */}
      <div style={{
        position: 'relative',
        width: '420px',
        maxWidth: '90vw',
        height: '100%',
        backgroundColor: 'var(--background-card)',
        color: 'var(--text-primary)',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideInRight 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        zIndex: 210
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--background-subnav)',
          color: 'var(--text-light)'
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} /> Shopping Cart
          </h2>
          <button 
            onClick={onClose}
            style={{
              padding: '6px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: 'var(--text-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items List */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px'
        }}>
          {cart.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              textAlign: 'center',
              gap: '16px'
            }}>
              <ShoppingBag size={64} style={{ color: 'var(--text-secondary)', opacity: 0.3 }} />
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>Your cart is empty</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Explore departments and add amazing items to get started!
                </p>
              </div>
              <button onClick={onClose} className="yellow-button">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cart.map((item, idx) => (
                <div 
                  key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} 
                  style={{
                    display: 'flex',
                    gap: '12px',
                    paddingBottom: '16px',
                    borderBottom: '1px solid var(--border-color)',
                    animation: 'fadeIn 0.2s ease-out'
                  }}
                >
                  <div style={{
                    width: '70px',
                    height: '70px',
                    backgroundColor: '#fff',
                    borderRadius: 'var(--border-radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4px',
                    flexShrink: 0
                  }}>
                    <img src={item.image} alt={item.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
                    <h4 style={{
                      fontSize: '13px',
                      fontWeight: '600',
                      lineHeight: '1.3',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      marginBottom: '2px'
                    }}>
                      {item.title}
                    </h4>
                    <span style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                      Options: {item.selectedColor} / {item.selectedSize}
                    </span>
                    
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                      {/* Quantity Controls */}
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden' }}>
                        <button 
                          onClick={() => updateQuantity(item, item.quantity - 1)}
                          style={{ padding: '2px 8px', backgroundColor: 'var(--background-base)' }}
                        >
                          -
                        </button>
                        <span style={{ padding: '2px 10px', fontSize: '13px', fontWeight: 'bold' }}>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item, item.quantity + 1)}
                          style={{ padding: '2px 8px', backgroundColor: 'var(--background-base)' }}
                        >
                          +
                        </button>
                      </div>

                      <span style={{ fontSize: '14px', fontWeight: 'bold' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item)}
                    style={{ color: 'var(--accent-red)', padding: '6px', alignSelf: 'flex-start' }}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div style={{
            padding: '24px',
            borderTop: '1px solid var(--border-color)',
            backgroundColor: 'var(--background-base)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span>Items Total:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span>Shipping & Handling:</span>
              <span style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>FREE</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border-color)', paddingTop: '12px', marginBottom: '20px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '16px' }}>Estimated Subtotal:</span>
              <span style={{ fontWeight: '800', fontSize: '20px', color: 'var(--text-primary)' }}>${subtotal.toFixed(2)}</span>
            </div>

            <button 
              onClick={onCheckout}
              className="orange-button"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px',
                fontWeight: 'bold',
                fontSize: '15px'
              }}
            >
              <CreditCard size={18} />
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
