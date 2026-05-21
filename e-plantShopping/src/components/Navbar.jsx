import React from 'react';
import { useSelector } from 'react-redux';
import { selectCartTotalItems } from './CartSlice';

function Navbar({ currentPage, onNavigate }) {
  const totalItems = useSelector(selectCartTotalItems);

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        {/* Logo */}
        <button onClick={() => onNavigate('landing')} style={styles.logo}>
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=40&h=40&fit=crop"
            alt="Paradise Nursery"
            style={styles.logoImg}
          />
          <span style={styles.logoText}>Paradise Nursery</span>
        </button>

        {/* Navigation Links */}
        <nav style={styles.nav}>
          <button
            onClick={() => onNavigate('landing')}
            style={{
              ...styles.navLink,
              ...(currentPage === 'landing' ? styles.navLinkActive : {}),
            }}
          >
            🏠 Accueil
          </button>
          <button
            onClick={() => onNavigate('products')}
            style={{
              ...styles.navLink,
              ...(currentPage === 'products' ? styles.navLinkActive : {}),
            }}
          >
            🌿 Plantes
          </button>
          <button
            onClick={() => onNavigate('cart')}
            style={{
              ...styles.navLink,
              ...(currentPage === 'cart' ? styles.navLinkActive : {}),
            }}
          >
            Panier
          </button>
        </nav>

        {/* Cart Icon with dynamic badge */}
        <button onClick={() => onNavigate('cart')} style={styles.cartButton}>
          <span style={styles.cartIcon}>🛒</span>
          {totalItems > 0 && (
            <span style={styles.badge}>{totalItems}</span>
          )}
        </button>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: 'rgba(26, 71, 49, 0.97)',
    backdropFilter: 'blur(12px)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    borderBottom: '1px solid rgba(118, 196, 66, 0.2)',
    boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
  },
  inner: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 24px',
    height: '68px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
  },
  logo: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '0',
  },
  logoImg: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #76c442',
  },
  logoText: {
    color: '#ffffff',
    fontSize: '1.15rem',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    fontFamily: 'Georgia, serif',
  },
  nav: {
    display: 'flex',
    gap: '4px',
  },
  navLink: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'rgba(200, 230, 200, 0.75)',
    fontSize: '0.88rem',
    fontFamily: 'Georgia, serif',
    padding: '7px 16px',
    borderRadius: '20px',
    transition: 'all 0.2s',
    fontWeight: '500',
  },
  navLinkActive: {
    background: 'rgba(118, 196, 66, 0.2)',
    color: '#76c442',
    fontWeight: '700',
  },
  cartButton: {
    background: '#2d7a4f',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '24px',
    padding: '9px 18px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    position: 'relative',
    transition: 'background 0.2s',
  },
  cartIcon: {
    fontSize: '1.2rem',
  },
  badge: {
    background: '#e53935',
    color: '#fff',
    borderRadius: '50%',
    minWidth: '22px',
    height: '22px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.72rem',
    fontWeight: '700',
    fontFamily: 'sans-serif',
  },
};

export default Navbar;
