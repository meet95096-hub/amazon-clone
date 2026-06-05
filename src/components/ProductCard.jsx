import React from 'react';
import { Star, StarHalf, ShoppingCart, Eye } from 'lucide-react';

// Render rating stars helper
export function RatingStars({ rating }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars.push(<Star key={i} size={15} fill="currentColor" />);
    } else if (i === fullStars + 1 && hasHalf) {
      stars.push(<StarHalf key={i} size={15} fill="currentColor" />);
    } else {
      stars.push(<Star key={i} size={15} style={{ opacity: 0.2 }} />);
    }
  }

  return <div className="stars-container">{stars}</div>;
}

export default function ProductCard({ product, type = 'standard', onProductClick, onAddToCart }) {
  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  if (type === 'shelf') {
    // Horizontal shelf item layout
    return (
      <div 
        onClick={() => onProductClick(product)}
        className="product-card shelf-card"
        style={{
          flex: '0 0 240px',
          backgroundColor: 'var(--background-card)',
          borderRadius: 'var(--border-radius-md)',
          padding: '16px',
          boxShadow: 'var(--shadow-sm)',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all var(--transition-fast)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {product.badge && (
          <span style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            backgroundColor: 'var(--amazon-orange)',
            color: 'var(--amazon-navy-dark)',
            fontSize: '11px',
            fontWeight: 'bold',
            padding: '2px 8px',
            borderRadius: 'var(--border-radius-sm)',
            zIndex: 1
          }}>
            {product.badge}
          </span>
        )}

        <div style={{
          width: '100%',
          height: '160px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          marginBottom: '12px',
          backgroundColor: '#fff',
          borderRadius: 'var(--border-radius-sm)',
          padding: '8px'
        }}>
          <img 
            src={product.image} 
            alt={product.title}
            className="product-image"
            style={{
              maxHeight: '100%',
              maxWidth: '100%',
              objectFit: 'contain',
              transition: 'transform var(--transition-normal)'
            }}
          />
        </div>

        <h4 style={{
          fontSize: '14px',
          fontWeight: '500',
          lineHeight: '1.4',
          height: '38px',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          marginBottom: '6px'
        }}>
          {product.title}
        </h4>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <RatingStars rating={product.rating} />
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>({product.ratingsCount})</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <span style={{ fontSize: '18px', fontWeight: '800' }}>
            ${product.price.toFixed(2)}
          </span>
          
          <div style={{ display: 'flex', gap: '6px' }}>
            <button 
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="yellow-button"
              style={{
                padding: '6px 10px',
                borderRadius: 'var(--border-radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title={product.inStock ? 'Add to Cart' : 'Out of Stock'}
            >
              <ShoppingCart size={15} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Standard Grid Product Card
  return (
    <div 
      onClick={() => onProductClick(product)}
      className="product-card standard-card"
      style={{
        backgroundColor: 'var(--background-card)',
        borderRadius: 'var(--border-radius-md)',
        padding: '20px',
        boxShadow: 'var(--shadow-sm)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all var(--transition-fast)',
        position: 'relative',
        animation: 'fadeIn 0.4s ease-out'
      }}
    >
      {product.badge && (
        <span style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          backgroundColor: 'var(--amazon-orange)',
          color: 'var(--amazon-navy-dark)',
          fontSize: '11px',
          fontWeight: 'bold',
          padding: '4px 10px',
          borderRadius: 'var(--border-radius-sm)',
          zIndex: 1
        }}>
          {product.badge}
        </span>
      )}

      {/* Product Image Panel */}
      <div className="product-image-container" style={{
        width: '100%',
        height: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        marginBottom: '16px',
        backgroundColor: '#fff',
        borderRadius: 'var(--border-radius-md)',
        padding: '12px',
        position: 'relative'
      }}>
        <img 
          src={product.image} 
          alt={product.title}
          className="product-image"
          style={{
            maxHeight: '100%',
            maxWidth: '100%',
            objectFit: 'contain',
            transition: 'transform var(--transition-normal)'
          }}
        />
        
        {/* Quick View Hover Indicator */}
        <div 
          className="quick-view-overlay"
          style={{
            position: 'absolute',
            top: 0, right: 0, bottom: 0, left: 0,
            backgroundColor: 'rgba(0,0,0,0.03)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            transition: 'opacity var(--transition-fast)'
          }}
        >
          <span className="glass-panel" style={{
            padding: '8px 16px',
            borderRadius: '9999px',
            fontSize: '13px',
            fontWeight: '600',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <Eye size={14} /> Quick View
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span style={{ 
          fontSize: '12px', 
          color: 'var(--amazon-orange-hover)', 
          fontWeight: 'bold', 
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '4px'
        }}>
          {product.category}
        </span>

        <h3 style={{
          fontSize: '15px',
          fontWeight: '600',
          lineHeight: '1.4',
          height: '42px',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          marginBottom: '8px',
          color: 'var(--text-primary)'
        }}>
          {product.title}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
          <RatingStars rating={product.rating} />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>({product.ratingsCount})</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
          <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-primary)' }}>
            ${product.price.toFixed(2)}
          </span>
          {!product.inStock && (
            <span style={{ fontSize: '12px', color: 'var(--accent-red)', fontWeight: 'bold' }}>
              Temporarily Out of Stock
            </span>
          )}
        </div>

        <button 
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="yellow-button"
          style={{
            marginTop: 'auto',
            width: '100%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px 16px',
            opacity: product.inStock ? 1 : 0.6,
            cursor: product.inStock ? 'pointer' : 'not-allowed'
          }}
        >
          <ShoppingCart size={16} />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>

      <style>{`
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--amazon-yellow);
        }
        .product-card:hover .product-image {
          transform: scale(1.05);
        }
        .product-card:hover .quick-view-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
}
