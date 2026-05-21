import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  updateQuantity,
  incrementQuantity,
  decrementQuantity,
  selectCartItems,
  selectCartTotalItems,
} from './CartSlice';
import Navbar from './Navbar';

// Calcule le montant total du panier en itérant sur tous les articles (quantité × prix)
const calculateTotalAmount = (items) => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

// Calcule le coût total d'un article individuel (quantité × prix unitaire)
const calculateItemTotal = (item) => {
  return item.price * item.quantity;
};

function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalItems = useSelector(selectCartTotalItems);
  const [checkoutClicked, setCheckoutClicked] = useState(false);

  // Montant total du panier — recalculé dynamiquement à chaque changement
  const totalAmount = calculateTotalAmount(cartItems);

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id) => {
    // Si quantité = 1, décrémente vers 0 → supprime automatiquement via reducer
    dispatch(decrementQuantity(id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch(removeItem(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  return (
    <div style={styles.page}>
      <Navbar currentPage="cart" onNavigate={onNavigate} />

      <main style={styles.main}>
        {/* Page header */}
        <div style={styles.pageHeader}>
          <h2 style={styles.pageTitle}>Mon Panier</h2>
          {cartItems.length > 0 && (
            <p style={styles.pageSubtitle}>
              {totalItems} plante{totalItems > 1 ? 's' : ''} au total •{' '}
              <strong style={{ color: '#2d7a4f' }}>
                Montant total : {totalAmount.toFixed(2)} €
              </strong>
            </p>
          )}
        </div>

        {/* Empty state */}
        {cartItems.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🛒</div>
            <h3 style={styles.emptyTitle}>Votre panier est vide</h3>
            <p style={styles.emptyText}>Découvrez nos magnifiques plantes d'intérieur</p>
            <button style={styles.continueBtn} onClick={() => onNavigate('products')}>
              ← Voir les plantes
            </button>
          </div>
        ) : (
          <div style={styles.cartLayout}>

            {/* ── Liste des articles ───────────────────────────────────── */}
            <div style={styles.itemsList}>
              {cartItems.map(item => {
                // Coût total de cet article — mis à jour dynamiquement
                const itemTotal = calculateItemTotal(item);

                return (
                  <div key={item.id} style={styles.cartRow}>
                    {/* Vignette */}
                    <img src={item.image} alt={item.name} style={styles.thumbnail} />

                    {/* Nom + prix unitaire */}
                    <div style={styles.itemInfo}>
                      <h4 style={styles.itemName}>{item.name}</h4>
                      <p style={styles.itemUnit}>
                        Prix unitaire : <strong>{item.price.toFixed(2)} €</strong>
                      </p>
                    </div>

                    {/* Boutons augmenter / diminuer */}
                    <div style={styles.qtyControls}>
                      <button
                        style={styles.qtyBtn}
                        onClick={() => handleDecrement(item.id)}
                        title="Diminuer la quantité"
                      >
                        −
                      </button>
                      <span style={styles.qtyValue}>{item.quantity}</span>
                      <button
                        style={styles.qtyBtn}
                        onClick={() => handleIncrement(item.id)}
                        title="Augmenter la quantité"
                      >
                        +
                      </button>
                    </div>

                    {/* Coût total de l'article — mis à jour dynamiquement */}
                    <div style={styles.lineTotal}>
                      <p style={styles.lineTotalLabel}>Total article</p>
                      <p style={styles.lineTotalValue}>{itemTotal.toFixed(2)} €</p>
                    </div>

                    {/* Bouton de suppression */}
                    <button
                      style={styles.deleteBtn}
                      onClick={() => handleRemove(item.id)}
                      title="Supprimer cet article"
                    >
                      🗑️
                    </button>
                  </div>
                );
              })}
            </div>

            {/* ── Récapitulatif ────────────────────────────────────────── */}
            <div style={styles.summary}>
              <h3 style={styles.summaryTitle}>Récapitulatif</h3>

              <div style={styles.summaryRow}>
                <span>Nombre de plantes</span>
                <strong>{totalItems}</strong>
              </div>
              <div style={styles.summaryRow}>
                <span>Types d'articles</span>
                <strong>{cartItems.length}</strong>
              </div>

              <div style={styles.summaryDivider} />

              {/* Montant total — calculé dynamiquement via calculateTotalAmount() */}
              <div style={{ ...styles.summaryRow, ...styles.summaryTotalRow }}>
                <span>Montant total du panier</span>
                <strong style={styles.totalAmount}>{totalAmount.toFixed(2)} €</strong>
              </div>

              {/* Boutons d'action */}
              <div style={styles.actions}>
                <button
                  style={styles.continueShoppingBtn}
                  onClick={() => onNavigate('products')}
                >
                  ← Continuer mes achats
                </button>
                <button
                  style={styles.checkoutBtn}
                  onClick={() => setCheckoutClicked(true)}
                >
                  Passer la commande →
                </button>
              </div>

              {/* Message Coming Soon */}
              {checkoutClicked && (
                <div style={styles.comingSoon}>
                  <span style={{ fontSize: '1.4rem' }}>🚀</span>
                  <div>
                    <p style={styles.comingSoonTitle}>Coming Soon!</p>
                    <p style={styles.comingSoonText}>
                      La fonctionnalité de paiement sera disponible prochainement.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#faf7f2',
    fontFamily: 'Georgia, serif',
  },
  main: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '40px 24px 80px',
  },
  pageHeader: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  pageTitle: {
    fontSize: '2.4rem',
    fontWeight: '700',
    color: '#1a4731',
    letterSpacing: '-0.03em',
    marginBottom: '8px',
  },
  pageSubtitle: {
    color: '#6b7c6d',
    fontSize: '1rem',
  },

  // Empty state
  emptyState: {
    textAlign: 'center',
    padding: '80px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
  },
  emptyIcon: { fontSize: '4rem' },
  emptyTitle: { fontSize: '1.5rem', color: '#1a4731', fontWeight: '700' },
  emptyText: { color: '#6b7c6d', fontStyle: 'italic' },

  // Layout
  cartLayout: {
    display: 'grid',
    gridTemplateColumns: '1fr 340px',
    gap: '32px',
    alignItems: 'start',
  },

  // Items list
  itemsList: {
    background: '#ffffff',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(26,71,49,0.08)',
  },
  cartRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 20px',
    borderBottom: '1px solid #e8f5e9',
    flexWrap: 'wrap',
  },

  // Thumbnail
  thumbnail: {
    width: '72px',
    height: '72px',
    borderRadius: '12px',
    objectFit: 'cover',
    flexShrink: 0,
    border: '2px solid #e8f5e9',
  },

  // Item info
  itemInfo: { flex: 1, minWidth: '130px' },
  itemName: {
    fontSize: '0.95rem',
    fontWeight: '700',
    color: '#1a4731',
    marginBottom: '4px',
  },
  itemUnit: { fontSize: '0.82rem', color: '#6b7c6d' },

  // Qty controls
  qtyControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: '#e8f5e9',
    borderRadius: '24px',
    padding: '4px 10px',
  },
  qtyBtn: {
    background: '#2d7a4f',
    color: '#fff',
    border: 'none',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '1.1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    lineHeight: 1,
    fontFamily: 'sans-serif',
  },
  qtyValue: {
    fontWeight: '700',
    fontSize: '1rem',
    minWidth: '22px',
    textAlign: 'center',
    color: '#1a4731',
  },

  // Line total — dynamically updated
  lineTotal: { minWidth: '90px', textAlign: 'right' },
  lineTotalLabel: {
    fontSize: '0.7rem',
    color: '#6b7c6d',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: '2px',
  },
  lineTotalValue: { fontWeight: '700', color: '#1a4731', fontSize: '0.95rem' },

  // Delete button
  deleteBtn: {
    background: 'none',
    border: '1px solid #ffcdd2',
    borderRadius: '10px',
    padding: '7px 10px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.2s',
    flexShrink: 0,
  },

  // Summary panel
  summary: {
    background: '#ffffff',
    borderRadius: '20px',
    padding: '28px',
    boxShadow: '0 4px 20px rgba(26,71,49,0.08)',
    position: 'sticky',
    top: '88px',
  },
  summaryTitle: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#1a4731',
    marginBottom: '20px',
    paddingBottom: '16px',
    borderBottom: '2px solid #e8f5e9',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.9rem',
    color: '#6b7c6d',
    marginBottom: '12px',
  },
  summaryDivider: {
    height: '1px',
    background: '#e8f5e9',
    margin: '16px 0',
  },
  summaryTotalRow: {
    fontSize: '1rem',
    color: '#1a4731',
    fontWeight: '700',
    marginBottom: '24px',
  },
  totalAmount: {
    fontSize: '1.4rem',
    color: '#2d7a4f',
  },

  // Action buttons
  actions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  continueShoppingBtn: {
    background: 'none',
    border: '2px solid #2d7a4f',
    color: '#2d7a4f',
    borderRadius: '24px',
    padding: '11px 16px',
    cursor: 'pointer',
    fontFamily: 'Georgia, serif',
    fontWeight: '600',
    fontSize: '0.85rem',
    textAlign: 'center',
    transition: 'all 0.2s',
  },
  checkoutBtn: {
    background: '#1a4731',
    border: 'none',
    color: '#ffffff',
    borderRadius: '24px',
    padding: '13px 16px',
    cursor: 'pointer',
    fontFamily: 'Georgia, serif',
    fontWeight: '600',
    fontSize: '0.9rem',
    textAlign: 'center',
    transition: 'all 0.2s',
  },
  continueBtn: {
    background: '#1a4731',
    color: '#fff',
    border: 'none',
    borderRadius: '32px',
    padding: '13px 32px',
    cursor: 'pointer',
    fontFamily: 'Georgia, serif',
    fontWeight: '600',
    fontSize: '0.95rem',
    marginTop: '8px',
  },

  // Coming soon
  comingSoon: {
    marginTop: '16px',
    background: '#e8f5e9',
    borderRadius: '14px',
    padding: '14px 16px',
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    border: '1px solid #a5d6a7',
  },
  comingSoonTitle: {
    fontWeight: '700',
    color: '#1a4731',
    fontSize: '0.9rem',
    marginBottom: '3px',
  },
  comingSoonText: {
    color: '#6b7c6d',
    fontSize: '0.8rem',
    lineHeight: '1.4',
  },
};

export default CartItem;
