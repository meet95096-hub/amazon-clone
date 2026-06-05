import React from 'react';
import { X, User, ChevronRight, Globe, HelpCircle, Settings, LogOut, LogIn } from 'lucide-react';
import { CATEGORIES } from '../data';

export default function Sidebar({ isOpen, onClose, setSelectedCategory, user, setUser }) {
  if (!isOpen) return null;

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    onClose();
  };

  const handleAuth = () => {
    if (user) {
      setUser(null);
    } else {
      setUser({ name: 'Alex Johnson', email: 'alex@example.com' });
    }
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 200,
      display: 'flex'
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

      {/* Sidebar Content */}
      <div style={{
        position: 'relative',
        width: '365px',
        maxWidth: '85vw',
        height: '100%',
        backgroundColor: 'var(--background-card)',
        color: 'var(--text-primary)',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideInLeft 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        zIndex: 210
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: 'var(--background-subnav)',
          color: 'var(--text-light)',
          padding: '16px 36px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          height: '50px'
        }}>
          <User size={24} style={{ color: 'var(--amazon-yellow)' }} />
          <span style={{ fontWeight: 'bold', fontSize: '18px' }}>
            Hello, {user ? user.name : 'Sign In'}
          </span>
        </div>

        {/* Scrollable Categories List */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px 0'
        }}>
          {/* Section: Shop by Department */}
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', padding: '0 36px 12px 36px' }}>Shop by Department</h3>
            {CATEGORIES.map(cat => (
              <div 
                key={cat.id} 
                onClick={() => handleCategorySelect(cat.id)}
                className="sidebar-item"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 36px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'background-color var(--transition-fast)'
                }}
              >
                <span>{cat.name}</span>
                <ChevronRight size={16} style={{ color: 'var(--text-secondary)' }} />
              </div>
            ))}
          </div>

          {/* Section: Help & Settings */}
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', padding: '0 36px 12px 36px' }}>Help & Settings</h3>
            
            <div className="sidebar-item" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 36px', cursor: 'pointer', fontSize: '14px' }}>
              <Globe size={18} style={{ color: 'var(--text-secondary)' }} />
              <span>English</span>
            </div>

            <div className="sidebar-item" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 36px', cursor: 'pointer', fontSize: '14px' }}>
              <Settings size={18} style={{ color: 'var(--text-secondary)' }} />
              <span>Your Account</span>
            </div>

            <div className="sidebar-item" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 36px', cursor: 'pointer', fontSize: '14px' }}>
              <HelpCircle size={18} style={{ color: 'var(--text-secondary)' }} />
              <span>Customer Service</span>
            </div>

            <div 
              onClick={handleAuth}
              className="sidebar-item" 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '12px 36px', 
                cursor: 'pointer', 
                fontSize: '14px',
                fontWeight: '600',
                color: user ? 'var(--accent-red)' : 'var(--amazon-orange-hover)'
              }}
            >
              {user ? (
                <>
                  <LogOut size={18} />
                  <span>Sign Out</span>
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  <span>Sign In</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Close Button Inside Drawer */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '10px',
            right: '-46px',
            backgroundColor: 'transparent',
            color: 'var(--text-light)',
            padding: '8px',
            borderRadius: 'var(--border-radius-sm)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={28} />
        </button>
      </div>

      <style>{`
        .sidebar-item:hover {
          background-color: var(--background-base);
        }
      `}</style>
    </div>
  );
}
