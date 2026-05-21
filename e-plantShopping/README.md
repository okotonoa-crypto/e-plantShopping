# Paradise Nursery 🌿

## Project Name: Paradise Nursery Shopping Application

A React-based e-commerce interface for browsing and purchasing indoor plants, built with Redux Toolkit for state management.

## Features

- **Landing Page**: Welcoming homepage with background image, company info, and Get Started button
- **Product Listing Page**: Browse 6+ indoor plants organized into 3+ categories, with Add to Cart functionality
- **Shopping Cart Page**: Full cart management with quantity controls, item removal, and order summary

## Technologies Used

- React 18 (with Hooks)
- Redux Toolkit (CartSlice)
- React Redux
- Vite (build tool)
- CSS Modules / inline styles

## Project Structure

```
src/
├── App.jsx          # Main app with routing and landing page
├── App.css          # Global styles including background image
├── store.js         # Redux store configuration
├── components/
│   ├── AboutUs.jsx      # Company description component
│   ├── ProductList.jsx  # Product listing with categories
│   ├── CartItem.jsx     # Shopping cart page
│   ├── CartSlice.jsx    # Redux slice for cart state
│   └── Navbar.jsx       # Shared navigation header
```

## Getting Started

```bash
npm install
npm run dev
```

## Deployment

Deployed via GitHub Pages at: https://okotonoa.github.io/paradise-nursery

## Course

IBM Full Stack Software Developer — React Capstone Project
