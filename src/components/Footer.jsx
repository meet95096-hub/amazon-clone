import React from 'react';
import { Globe, DollarSign } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      backgroundColor: 'var(--amazon-navy-dark)',
      color: 'var(--text-light)',
      fontSize: '13px',
      marginTop: '60px'
    }}>
      {/* Back to Top */}
      <button 
        onClick={scrollToTop}
        style={{
          width: '100%',
          backgroundColor: 'var(--amazon-navy-medium)',
          color: 'var(--text-light)',
          padding: '15px 0',
          textAlign: 'center',
          fontWeight: '500',
          fontSize: '13px',
          borderBottom: '1px solid var(--border-color)',
          display: 'block'
        }}
        className="back-to-top-btn"
      >
        Back to top
      </button>

      {/* Directory Columns */}
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '40px',
        padding: '40px 20px',
        borderBottom: '1px solid var(--amazon-navy-light)'
      }}>
        {/* Column 1 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '4px' }}>Get to Know Us</h4>
          <a href="#" className="footer-link">Careers</a>
          <a href="#" className="footer-link">Blog</a>
          <a href="#" className="footer-link">About Amazon</a>
          <a href="#" className="footer-link">Investor Relations</a>
          <a href="#" className="footer-link">Amazon Devices</a>
          <a href="#" className="footer-link">Amazon Science</a>
        </div>

        {/* Column 2 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '4px' }}>Make Money with Us</h4>
          <a href="#" className="footer-link">Sell products on Amazon</a>
          <a href="#" className="footer-link">Sell on Amazon Business</a>
          <a href="#" className="footer-link">Sell apps on Amazon</a>
          <a href="#" className="footer-link">Become an Affiliate</a>
          <a href="#" className="footer-link">Advertise Your Products</a>
          <a href="#" className="footer-link">Self-Publish with Us</a>
          <a href="#" className="footer-link">Host an Amazon Hub</a>
        </div>

        {/* Column 3 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '4px' }}>Amazon Payment Products</h4>
          <a href="#" className="footer-link">Amazon Business Card</a>
          <a href="#" className="footer-link">Shop with Points</a>
          <a href="#" className="footer-link">Reload Your Balance</a>
          <a href="#" className="footer-link">Amazon Currency Converter</a>
        </div>

        {/* Column 4 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h4 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '4px' }}>Let Us Help You</h4>
          <a href="#" className="footer-link">Amazon and COVID-19</a>
          <a href="#" className="footer-link">Your Account</a>
          <a href="#" className="footer-link">Your Orders</a>
          <a href="#" className="footer-link">Shipping Rates & Policies</a>
          <a href="#" className="footer-link">Returns & Replacements</a>
          <a href="#" className="footer-link">Manage Your Content and Devices</a>
          <a href="#" className="footer-link">Help</a>
        </div>
      </div>

      {/* Brand & Localization Footer */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '24px',
        padding: '30px 20px',
        backgroundColor: 'var(--amazon-navy-dark)'
      }}>
        <span style={{ fontSize: '20px', fontWeight: '800' }}>
          amazon<span style={{ color: 'var(--amazon-yellow)' }}>.clone</span>
        </span>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            border: '1px solid var(--border-color)',
            padding: '6px 12px',
            borderRadius: 'var(--border-radius-sm)',
            color: 'var(--text-light)',
            fontSize: '12px'
          }}>
            <Globe size={14} /> English
          </button>
          
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            border: '1px solid var(--border-color)',
            padding: '6px 12px',
            borderRadius: 'var(--border-radius-sm)',
            color: 'var(--text-light)',
            fontSize: '12px'
          }}>
            <DollarSign size={14} /> USD - U.S. Dollar
          </button>
        </div>
      </div>

      {/* Final Copy Credits */}
      <div style={{
        backgroundColor: '#0f141d',
        padding: '24px 20px',
        textAlign: 'center',
        fontSize: '11px',
        color: '#a0a5af'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '10px' }}>
          <a href="#" className="credit-link">Conditions of Use</a>
          <a href="#" className="credit-link">Privacy Notice</a>
          <a href="#" className="credit-link">Consumer Health Data Privacy Disclosure</a>
          <a href="#" className="credit-link">Your Ads Privacy Choices</a>
        </div>
        <p>© 2026, Amazon.com, Inc. or its affiliates. Simulated Amazon Clone by Antigravity AI.</p>
      </div>

      <style>{`
        .back-to-top-btn:hover {
          background-color: var(--amazon-navy-light) !important;
        }
        .footer-link {
          color: #ddd;
          transition: color var(--transition-fast);
        }
        .footer-link:hover {
          color: var(--amazon-yellow);
          text-decoration: underline;
        }
        .credit-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </footer>
  );
}
