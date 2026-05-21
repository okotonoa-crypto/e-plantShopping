import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems } from './CartSlice';
import Navbar from './Navbar';

// Plant data with real Unsplash image URLs
const plantsData = [
  // ── Tropicales ──────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Monstera Deliciosa',
    category: 'Tropicales',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&h=300&fit=crop',
    description: 'Feuilles fenêtrées iconiques, parfaite pour les intérieurs lumineux.',
  },
  {
    id: 2,
    name: 'Philodendron Brasil',
    category: 'Tropicales',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&h=300&fit=crop',
    description: 'Panachure vert & jaune éclatant, pousse rapide et facile.',
  },
  {
    id: 3,
    name: 'Strelitzia Reginae',
    category: 'Tropicales',
    price: 32.50,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    description: "L'oiseau de paradis aux fleurs spectaculaires orange et bleues.",
  },

  // ── Succulentes ─────────────────────────────────────────────────────────
  {
    id: 4,
    name: 'Aloe Vera',
    category: 'Succulentes',
    price: 14.50,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&h=300&fit=crop',
    description: 'Plante médicinale millénaire, très facile à entretenir.',
  },
  {
    id: 5,
    name: 'Echeveria Elegans',
    category: 'Succulentes',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=300&fit=crop',
    description: 'Rosette argentée et veloutée, pousse en plein soleil.',
  },
  {
    id: 6,
    name: 'Haworthia Fasciata',
    category: 'Succulentes',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1574263867128-a3d5c1b1deae?w=400&h=300&fit=crop',
    description: 'Zébrée de blanc, tolère les faibles luminosités.',
  },

  // ── Purifiantes ─────────────────────────────────────────────────────────
  {
    id: 7,
    name: 'Spathiphyllum',
    category: 'Purifiantes',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&h=300&fit=crop',
    description: 'Lys de paix — champion de la purification de l\'air intérieur.',
  },
  {
    id: 8,
    name: 'Chlorophytum',
    category: 'Purifiantes',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400&h=300&fit=crop',
    description: 'Plante araignée, idéale pour les débutants, retombe en cascade.',
  },
  {
    id: 9,
    name: 'Ficus Lyrata',
    category: 'Purifiantes',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1586093021357-bb4a1f4e5d58?w=400&h=300&fit=crop',
    description: 'Figuier lyre majestueux, statement plant par excellence.',
  },
];

const CATEGORIES = [...new Set(plantsData.map(p => p.category))];

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const addedIds = new Set(cartItems.map(item => item.id));

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div style={styles.page}>
      <Navbar currentPage="products" onNavigate={onNavigate} />

      <main style={styles.main}>
        {/* Page header */}
        <div style={styles.pageHeader}>
          <h2 style={styles.pageTitle}>Nos Plantes d'Intérieur</h2>
          <p style={styles.pageSubtitle}>
            Découvrez notre sélection de {plantsData.length} plantes cultivées avec soin
          </p>
        </div>

        {/* Categories */}
        {CATEGORIES.map(category => (
          <section key={category} style={styles.categorySection}>
            {/* Category heading */}
            <div style={styles.categoryHeader}>
              <span style={styles.categoryLine} />
              <h3 style={styles.categoryTitle}>{category}</h3>
              <span style={styles.categoryLine} />
            </div>

            {/* Products grid */}
            <div style={styles.grid}>
              {plantsData
                .filter(plant => plant.category === category)
                .map(plant => {
                  const isInCart = addedIds.has(plant.id);
                  return (
                    <div key={plant.id} style={styles.card}>
                      {/* Thumbnail */}
                      <div style={styles.imgWrapper}>
                        <img
                          src={plant.image}
                          alt={plant.name}
                          style={styles.img}
                          loading="lazy"
                        />
                        <div style={styles.imgOverlay} />
                        <span style={styles.categoryTag}>{category}</span>
                      </div>

                      {/* Card body */}
                      <div style={styles.cardBody}>
                        <h4 style={styles.plantName}>{plant.name}</h4>
                        <p style={styles.plantDesc}>{plant.description}</p>
                        <div style={styles.cardFooter}>
                          <span style={styles.price}>{plant.price.toFixed(2)} €</span>
                          <button
                            onClick={() => handleAddToCart(plant)}
                            disabled={isInCart}
                            style={{
                              ...styles.addBtn,
                              ...(isInCart ? styles.addBtnDisabled : styles.addBtnActive),
                            }}
                          >
                            {isInCart ? '✓ Ajouté' : '+ Ajouter au panier'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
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
    marginBottom: '48px',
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

  // Category
  categorySection: { marginBottom: '60px' },
  categoryHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '28px',
  },
  categoryLine: {
    flex: 1,
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #a5d6a7, transparent)',
  },
  categoryTitle: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: '#2d7a4f',
    textTransform: 'uppercase',
    letterSpacing: '0.14em',
    whiteSpace: 'nowrap',
  },

  // Grid
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '24px',
  },

  // Card
  card: {
    background: '#ffffff',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(26,71,49,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'default',
  },
  imgWrapper: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s',
  },
  imgOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.25) 100%)',
  },
  categoryTag: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    background: 'rgba(26,71,49,0.85)',
    color: '#76c442',
    fontSize: '0.7rem',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '12px',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  cardBody: {
    padding: '18px 20px 20px',
  },
  plantName: {
    fontSize: '1rem',
    fontWeight: '700',
    color: '#1a4731',
    marginBottom: '5px',
  },
  plantDesc: {
    fontSize: '0.82rem',
    color: '#6b7c6d',
    lineHeight: '1.5',
    marginBottom: '16px',
  },
  cardFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
  },
  price: {
    fontSize: '1.15rem',
    fontWeight: '700',
    color: '#2d7a4f',
  },
  addBtn: {
    border: 'none',
    borderRadius: '20px',
    padding: '8px 16px',
    fontSize: '0.8rem',
    fontFamily: 'Georgia, serif',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  },
  addBtnActive: {
    background: '#1a4731',
    color: '#ffffff',
  },
  addBtnDisabled: {
    background: '#c8e6c9',
    color: '#2d7a4f',
    cursor: 'not-allowed',
  },
};

export default ProductList;
