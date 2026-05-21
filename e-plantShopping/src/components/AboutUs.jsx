import React from 'react';

function AboutUs() {
  return (
    <div className="about-us-container" style={styles.container}>
      <h2 style={styles.title}>À Propos de Paradise Nursery</h2>
      <p style={styles.text}>
        Fondée en 2010, <strong>Paradise Nursery</strong> est une pépinière artisanale
        passionnée par la beauté du monde végétal. Notre mission est de vous apporter
        les plus belles plantes d'intérieur, soigneusement sélectionnées et cultivées
        dans le respect de l'environnement.
      </p>
      <p style={styles.text}>
        Chaque plante que nous proposons est cultivée dans nos serres écologiques,
        sans pesticides ni produits chimiques nocifs. Nous croyons que la nature
        a le pouvoir de transformer un espace de vie en véritable havre de paix.
      </p>
      <p style={styles.text}>
        Que vous soyez débutant ou expert en jardinage d'intérieur, notre équipe
        de spécialistes est là pour vous guider dans le choix de la plante parfaite
        pour votre foyer. Apportez la nature chez vous avec Paradise Nursery.
      </p>
    </div>
  );
}

const styles = {
  container: {
    background: 'rgba(255,255,255,0.15)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    padding: '32px 36px',
    maxWidth: '520px',
    border: '1px solid rgba(255,255,255,0.2)',
  },
  title: {
    color: '#76c442',
    fontSize: '1.3rem',
    fontWeight: '700',
    marginBottom: '16px',
    letterSpacing: '-0.02em',
  },
  text: {
    color: 'rgba(220, 240, 225, 0.9)',
    fontSize: '0.95rem',
    lineHeight: '1.75',
    marginBottom: '14px',
  },
};

export default AboutUs;
