import React, { useState } from 'react';
import { X, ShoppingCart, ShieldCheck, Truck, RefreshCw, Star } from 'lucide-react';
import { RatingStars } from './ProductCard';

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  const [selectedColor, setSelectedColor] = useState(
    product.specs && product.specs['Color'] ? product.specs['Color'] : 'Default'
  );
  const [selectedSize, setSelectedSize] = useState('Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' or 'reviews'

  const colors = ['Matte Black', 'Silver Grey', 'Crimson Red', 'Navy Blue', 'Forest Green'];
  const sizes = ['Small', 'Standard', 'Large'];

  const handleAddToCart = () => {
    onAddToCart({ ...product, quantity, selectedColor, selectedSize });
    onClose();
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
        onClick={onClose}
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

      {/* Modal Dialog */}
      <div 
        className="glass-panel"
        style={{
          position: 'relative',
          width: '1000px',
          maxWidth: '100%',
          maxHeight: '90vh',
          backgroundColor: 'var(--background-card)',
          color: 'var(--text-primary)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          animation: 'scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: 260
        }}
      >
        {/* Header/Close Button */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 24px',
          borderBottom: '1px solid var(--border-color)',
          position: 'sticky',
          top: 0,
          backgroundColor: 'var(--background-card)',
          zIndex: 10
        }}>
          <span style={{ fontWeight: '700', fontSize: '18px' }}>Product Details</span>
          <button 
            onClick={onClose}
            style={{
              padding: '6px',
              borderRadius: '50%',
              backgroundColor: 'var(--background-base)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="modal-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '32px',
          padding: '24px'
        }}>
          {/* Left Column: Image and Highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{
              width: '100%',
              height: '350px',
              backgroundColor: '#fff',
              borderRadius: 'var(--border-radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <img 
                src={product.image} 
                alt={product.title}
                style={{
                  maxHeight: '100%',
                  maxWidth: '100%',
                  objectFit: 'contain'
                }}
              />
            </div>

            {/* Quick Guarantees panel */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '10px',
              textAlign: 'center',
              fontSize: '11px',
              color: 'var(--text-secondary)'
            }}>
              <div className="glass-panel" style={{ padding: '10px', borderRadius: 'var(--border-radius-sm)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                <Truck size={18} style={{ color: 'var(--amazon-orange)' }} />
                <span>Free Delivery</span>
              </div>
              <div className="glass-panel" style={{ padding: '10px', borderRadius: 'var(--border-radius-sm)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                <RefreshCw size={18} style={{ color: 'var(--amazon-orange)' }} />
                <span>30-Day Return</span>
              </div>
              <div className="glass-panel" style={{ padding: '10px', borderRadius: 'var(--border-radius-sm)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={18} style={{ color: 'var(--amazon-orange)' }} />
                <span>1-Year Warranty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Information & Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <h2 style={{ fontSize: '22px', fontWeight: '800', lineHeight: 1.3, marginBottom: '6px' }}>
                {product.title}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                <RatingStars rating={product.rating} />
                <span style={{ fontWeight: '500', color: 'var(--amazon-orange-hover)' }}>{product.rating} stars</span>
                <span style={{ color: 'var(--text-secondary)' }}>| {product.ratingsCount} ratings</span>
              </div>
            </div>

            <div style={{ borderBottom: '1px solid var(--border-color)', borderTop: '1px solid var(--border-color)', padding: '12px 0' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '32px', fontWeight: '800', color: 'var(--text-primary)' }}>
                  ${product.price.toFixed(2)}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>List Price: <span style={{ textDecoration: 'line-through' }}>${(product.price * 1.25).toFixed(2)}</span> (Save 20%)</span>
              </div>
              <span style={{ fontSize: '13px', color: product.inStock ? 'var(--accent-green)' : 'var(--accent-red)', fontWeight: 'bold', display: 'block', marginTop: '4px' }}>
                {product.inStock ? 'In Stock. Available immediately.' : 'Temporarily Out of Stock. Expected in 2-3 weeks.'}
              </span>
            </div>

            <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
              {product.description}
            </p>

            {/* Select Options */}
            {product.inStock && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Color Selector */}
                {product.category === 'fashion' || product.category === 'electronics' ? (
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Color: <span style={{ color: 'var(--text-secondary)' }}>{selectedColor}</span></span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {colors.map(col => (
                        <button
                          key={col}
                          onClick={() => setSelectedColor(col)}
                          style={{
                            border: selectedColor === col ? '2px solid var(--amazon-orange)' : '1px solid var(--border-color)',
                            backgroundColor: col === 'Matte Black' ? '#111' : col === 'Silver Grey' ? '#ccc' : col === 'Crimson Red' ? '#900' : col === 'Navy Blue' ? '#003' : '#130',
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            boxShadow: 'inset 0 0 2px rgba(255,255,255,0.5)',
                            transform: selectedColor === col ? 'scale(1.1)' : 'none'
                          }}
                          title={col}
                        />
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Size Selector */}
                {product.category === 'fashion' && (
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>Size:</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {sizes.map(sz => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={selectedSize === sz ? 'yellow-button' : 'outline-button'}
                          style={{
                            padding: '6px 14px',
                            fontSize: '12px',
                            borderRadius: 'var(--border-radius-sm)'
                          }}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 'bold' }}>Qty:</span>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    style={{
                      padding: '4px 12px',
                      borderRadius: 'var(--border-radius-sm)',
                      borderColor: 'var(--border-color)',
                      backgroundColor: 'var(--background-card)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    {[1, 2, 3, 4, 5].map(q => (
                      <option key={q} value={q}>{q}</option>
                    ))}
                  </select>
                </div>

                <button 
                  onClick={handleAddToCart}
                  className="orange-button"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '12px',
                    fontWeight: 'bold',
                    marginTop: '8px'
                  }}
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Specs and Reviews Tabs */}
        <div style={{ borderTop: '1px solid var(--border-color)', padding: '24px' }}>
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '16px', gap: '16px' }}>
            <button 
              onClick={() => setActiveTab('specs')}
              style={{
                padding: '10px 16px',
                fontWeight: 'bold',
                borderBottom: activeTab === 'specs' ? '3px solid var(--amazon-orange)' : '3px solid transparent',
                color: activeTab === 'specs' ? 'var(--amazon-orange-hover)' : 'inherit'
              }}
            >
              Technical Specifications
            </button>
            <button 
              onClick={() => setActiveTab('reviews')}
              style={{
                padding: '10px 16px',
                fontWeight: 'bold',
                borderBottom: activeTab === 'reviews' ? '3px solid var(--amazon-orange)' : '3px solid transparent',
                color: activeTab === 'reviews' ? 'var(--amazon-orange-hover)' : 'inherit'
              }}
            >
              Customer Reviews ({product.reviews ? product.reviews.length : 0})
            </button>
          </div>

          {activeTab === 'specs' && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              maxWidth: '600px',
              animation: 'fadeIn 0.2s ease-out'
            }}>
              {product.specs ? Object.entries(product.specs).map(([key, val]) => (
                <div key={key} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', padding: '6px 0', borderBottom: '1px solid var(--border-color)', fontSize: '14px' }}>
                  <span style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>{key}</span>
                  <span>{val}</span>
                </div>
              )) : (
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No specifications listed for this product.</p>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'fadeIn 0.2s ease-out' }}>
              {product.reviews && product.reviews.length > 0 ? (
                product.reviews.map((rev, i) => (
                  <div key={i} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--amazon-navy-light)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: '12px'
                      }}>
                        {rev.user.charAt(0)}
                      </div>
                      <span style={{ fontWeight: 'bold', fontSize: '14px' }}>{rev.user}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', fontSize: '13px' }}>
                      <div style={{ display: 'flex', color: '#ff9900' }}>
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} size={13} fill={idx < rev.rating ? 'currentColor' : 'none'} style={{ opacity: idx < rev.rating ? 1 : 0.2 }} />
                        ))}
                      </div>
                      <span style={{ color: 'var(--text-secondary)' }}>Reviewed on {rev.date}</span>
                    </div>

                    <p style={{ fontSize: '13px', lineHeight: '1.5' }}>{rev.comment}</p>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No reviews yet. Be the first to review this product!</p>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .modal-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}
