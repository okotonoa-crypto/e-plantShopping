import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './components/CartSlice';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import './App.css';

// ─── Redux Store ──────────────────────────────────────────────────────────
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// ─── Landing Page ─────────────────────────────────────────────────────────
function LandingPage({ onNavigate }) {
  const [btnHover, setBtnHover] = useState(false);

  return (
    // Background image applied via App.css .landing-page class
    <div className="landing-page">
      {/* Floating decorative leaves */}
      {['🌿', '🍃', '🌱', '🪴', '🌺', '🌾'].map((leaf, i) => (
        <span
          key={i}
          className="floating-leaf"
          style={{
            top: `${8 + i * 14}%`,
            left: i % 2 === 0 ? `${4 + i * 2}%` : undefined,
            right: i % 2 !== 0 ? `${3 + i * 2}%` : undefined,
            fontSize: `${1.4 + i * 0.35}rem`,
            animationDelay: `${i * 0.9}s`,
          }}
        >
          {leaf}
        </span>
      ))}

      {/* Left: Company content */}
      <div style={styles.landingLeft}>
        <p style={styles.eyebrow}>Bienvenue chez</p>

        {/* Company name */}
        <h1 style={styles.companyName}>
          Paradise<br />
          <span style={styles.companyNameAccent}>Nursery</span>
        </h1>

        {/* AboutUs component — paragraph on the company */}
        <AboutUs />

        {/* Get Started button */}
        <button
          onClick={() => onNavigate('products')}
          style={{
            ...styles.getStartedBtn,
            ...(btnHover ? styles.getStartedBtnHover : {}),
          }}
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
        >
          Get Started →
        </button>
      </div>

      {/* Right: Preview cards */}
      <div style={styles.landingRight}>
        <div style={styles.previewCard}>
          <div style={styles.previewImgGrid}>
            <img
              src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=200&h=200&fit=crop"
              alt="Monstera"
              style={styles.previewImg}
            />
            <img
              src="https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=200&h=200&fit=crop"
              alt="Aloe Vera"
              style={styles.previewImg}
            />
            <img
              src="https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=200&h=200&fit=crop"
              alt="Spathiphyllum"
              style={styles.previewImg}
            />
            <img
              src="https://images.unsplash.com/photo-1586093021357-bb4a1f4e5d58?w=200&h=200&fit=crop"
              alt="Ficus"
              style={styles.previewImg}
            />
          </div>
          <p style={styles.previewLabel}>🌱 9+ variétés disponibles</p>
        </div>
      </div>
    </div>
  );
}

// ─── App Root ──────────────────────────────────────────────────────────────
function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing');

  const navigate = (page) => setCurrentPage(page);

  return (
    <div>
      {currentPage === 'landing' && (
        <LandingPage onNavigate={navigate} />
      )}
      {currentPage === 'products' && (
        <ProductList onNavigate={navigate} />
      )}
      {currentPage === 'cart' && (
        <CartItem onNavigate={navigate} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────
const styles = {
  // Landing left column
  landingLeft: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '540px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  eyebrow: {
    color: 'rgba(200,235,210,0.7)',
    fontSize: '0.88rem',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    fontFamily: 'Georgia, serif',
  },
  companyName: {
    fontSize: 'clamp(3.2rem, 8vw, 5.8rem)',
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: '0.95',
    letterSpacing: '-0.03em',
    fontFamily: 'Georgia, serif',
  },
  companyNameAccent: {
    color: '#76c442',
    fontStyle: 'italic',
  },

  // Get Started button
  getStartedBtn: {
    alignSelf: 'flex-start',
    background: '#2d7a4f',
    color: '#ffffff',
    border: 'none',
    borderRadius: '32px',
    padding: '14px 38px',
    fontSize: '1rem',
    fontFamily: 'Georgia, serif',
    fontWeight: '600',
    cursor: 'pointer',
    letterSpacing: '0.02em',
    boxShadow: '0 6px 28px rgba(45,122,79,0.4)',
    transition: 'all 0.25s',
  },
  getStartedBtnHover: {
    background: '#1a4731',
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 40px rgba(45,122,79,0.55)',
  },

  // Landing right column
  landingRight: {
    position: 'relative',
    zIndex: 2,
  },
  previewCard: {
    background: 'rgba(255,255,255,0.08)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '24px',
    padding: '24px',
    minWidth: '260px',
  },
  previewImgGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
    marginBottom: '16px',
  },
  previewImg: {
    width: '100%',
    aspectRatio: '1',
    objectFit: 'cover',
    borderRadius: '14px',
    border: '2px solid rgba(255,255,255,0.1)',
  },
  previewLabel: {
    color: 'rgba(200,235,210,0.75)',
    fontSize: '0.85rem',
    textAlign: 'center',
    fontFamily: 'Georgia, serif',
  },
};
