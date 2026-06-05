import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, ShieldCheck, Mail, MapPin, Calendar } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, cart, onOrderComplete }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: 'Alex Johnson',
    address: '123 Main St, Apt 4B',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    card: '4111 2222 3333 4444',
    expiry: '12/28',
    cvv: '123'
  });

  const [isOrdered, setIsOrdered] = useState(false);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + tax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsOrdered(true);
  };

  const handleFinish = () => {
    onOrderComplete();
    onClose();
  };

  // Format delivery date (3 days from now)
  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 250,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {/* Dark Overlay */}
      <div 
        onClick={isOrdered ? undefined : onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(5px)',
          animation: 'fadeIn 0.2s ease-out'
        }}
      />

      {/* Modal Dialogue Box */}
      <div 
        className="glass-panel"
        style={{
          position: 'relative',
          width: '800px',
          maxWidth: '100%',
          maxHeight: '90vh',
          backgroundColor: 'var(--background-card)',
          color: 'var(--text-primary)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          overflowY: 'auto',
          animation: 'scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: 260
        }}
      >
        {/* Close Button */}
        {!isOrdered && (
          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              padding: '6px',
              borderRadius: '50%',
              backgroundColor: 'var(--background-base)',
              color: 'var(--text-primary)',
              zIndex: 10
            }}
          >
            <X size={18} />
          </button>
        )}

        {!isOrdered ? (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px', padding: '32px' }} className="checkout-grid">
            {/* Form Side */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '800', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                Shipping & Payment Details
              </h2>
              
              {/* Shipping Address */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={16} style={{ color: 'var(--amazon-orange)' }} /> Shipping Address
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input 
                    type="text" 
                    name="name"
                    required
                    placeholder="Full Name" 
                    value={formData.name}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--background-card)', color: 'var(--text-primary)' }}
                  />
                  <input 
                    type="text" 
                    name="address"
                    required
                    placeholder="Street Address" 
                    value={formData.address}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--background-card)', color: 'var(--text-primary)' }}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '8px' }}>
                    <input 
                      type="text" 
                      name="city"
                      required
                      placeholder="City" 
                      value={formData.city}
                      onChange={handleChange}
                      style={{ padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--background-card)', color: 'var(--text-primary)' }}
                    />
                    <input 
                      type="text" 
                      name="state"
                      required
                      placeholder="State" 
                      value={formData.state}
                      onChange={handleChange}
                      style={{ padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--background-card)', color: 'var(--text-primary)' }}
                    />
                    <input 
                      type="text" 
                      name="zip"
                      required
                      placeholder="ZIP" 
                      value={formData.zip}
                      onChange={handleChange}
                      style={{ padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--background-card)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </div>
              </div>

              {/* Payment details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CreditCard size={16} style={{ color: 'var(--amazon-orange)' }} /> Credit Card Details
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input 
                    type="text" 
                    name="card"
                    required
                    placeholder="Card Number (4111 ...)" 
                    value={formData.card}
                    onChange={handleChange}
                    style={{ padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--background-card)', color: 'var(--text-primary)' }}
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <input 
                      type="text" 
                      name="expiry"
                      required
                      placeholder="MM/YY" 
                      value={formData.expiry}
                      onChange={handleChange}
                      style={{ padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--background-card)', color: 'var(--text-primary)' }}
                    />
                    <input 
                      type="password" 
                      name="cvv"
                      required
                      placeholder="CVV" 
                      maxLength="4"
                      value={formData.cvv}
                      onChange={handleChange}
                      style={{ padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--background-card)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Review Side */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: 'var(--background-base)',
              padding: '20px',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--border-color)'
            }}>
              <h3 style={{ fontSize: '16px', fontWeight: '800', marginBottom: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px' }}>
                Order Summary
              </h3>
              
              {/* Item Previews */}
              <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', marginBottom: '16px' }}>
                {cart.map(item => (
                  <div key={`${item.id}-${item.selectedColor}`} style={{ display: 'flex', justifyBetween: 'space-between', justifyContent: 'space-between', fontSize: '12px' }}>
                    <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '160px' }}>
                      {item.quantity}x {item.title}
                    </span>
                    <span style={{ fontWeight: '600' }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', borderTop: '1px dashed var(--border-color)', paddingTop: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Items Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Shipping:</span>
                  <span style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>FREE</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Estimated Tax (8%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '10px', marginTop: '4px' }}>
                  <span>Order Total:</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button 
                type="submit" 
                className="orange-button"
                style={{
                  width: '100%',
                  marginTop: '20px',
                  padding: '12px',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                Place Your Order
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '11px', marginTop: '12px', justifyContent: 'center' }}>
                <ShieldCheck size={14} style={{ color: 'var(--accent-green)' }} />
                <span>SSL Encrypted Checkout</span>
              </div>
            </div>
          </form>
        ) : (
          /* Success Screen */
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 32px',
            textAlign: 'center',
            gap: '20px'
          }}>
            <div style={{ position: 'relative' }}>
              <CheckCircle size={72} style={{ color: 'var(--accent-green)', fill: 'rgba(34, 197, 94, 0.1)', animation: 'scaleUp 0.4s ease-out' }} />
              {/* Quick Confetti dots */}
              <div className="confetti" style={{ position: 'absolute', top: -10, left: -10, backgroundColor: 'red', width: '6px', height: '6px', borderRadius: '50%' }} />
              <div className="confetti" style={{ position: 'absolute', top: -5, right: -15, backgroundColor: 'blue', width: '8px', height: '8px', borderRadius: '50%' }} />
              <div className="confetti" style={{ position: 'absolute', bottom: -5, left: -20, backgroundColor: 'gold', width: '7px', height: '7px', borderRadius: '20%' }} />
              <div className="confetti" style={{ position: 'absolute', bottom: -12, right: -5, backgroundColor: 'green', width: '6px', height: '6px', borderRadius: '50%' }} />
            </div>

            <div>
              <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px' }}>
                Thank you for your order!
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
                Your order simulation was completed successfully. A receipt has been sent to <strong>alex@example.com</strong>.
              </p>
            </div>

            <div 
              className="glass-panel"
              style={{
                width: '100%',
                maxWidth: '480px',
                padding: '20px',
                borderRadius: 'var(--border-radius-md)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Calendar style={{ color: 'var(--amazon-orange)' }} />
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block' }}>Guaranteed Delivery Date</span>
                  <span style={{ fontSize: '15px', fontWeight: 'bold' }}>{getDeliveryDate()}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin style={{ color: 'var(--amazon-orange)' }} />
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block' }}>Shipping To</span>
                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{formData.name} - {formData.address}, {formData.city}, {formData.state} {formData.zip}</span>
                </div>
              </div>
            </div>

            <button 
              onClick={handleFinish} 
              className="yellow-button"
              style={{ padding: '12px 32px', fontSize: '15px', fontWeight: 'bold' }}
            >
              Return to Homepage
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes drift {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100px) rotate(360deg); opacity: 0; }
        }
        .confetti {
          animation: drift 1.5s infinite ease-out;
        }
        @media (max-width: 768px) {
          .checkout-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}
