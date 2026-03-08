'use client';

import Image from 'next/image';
import './products.css';

const adminProducts = [
  {
    id: 'p1',
    name: 'Iphone 12',
    description: 'Apple iPhone with 8GB ram and 128GB ROM',
    price: 67999,
    originalPrice: 79999,
    discount: '15% off',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop'
  },
  {
    id: 'p2',
    name: 'Realme buds',
    description: 'TWS buds with 10.2mm drivers great active noise cancellation',
    price: 2599,
    originalPrice: 3999,
    discount: '35% off',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop'
  },
  {
    id: 'p3',
    name: 'MRF cricket bat',
    description: 'Popular willow wood cricket bat from MRF.',
    price: 1308,
    originalPrice: 1699,
    discount: '23% off',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop'
  }
];

export default function AdminProductsPage() {
  return (
    <div className="admin-products-layout">
      
      {/* Sidebar Filters */}
      <aside className="admin-sidebar">
        <h2 className="sidebar-title">Filters</h2>
        
        <div className="filter-group">
          <h3 className="filter-subtitle">Sort By</h3>
          <label className="radio-label">
            <input type="radio" name="sort" defaultChecked /> Popularity
          </label>
          <label className="radio-label">
            <input type="radio" name="sort" /> Price (low to high)
          </label>
          <label className="radio-label">
            <input type="radio" name="sort" /> Price (high to low)
          </label>
          <label className="radio-label">
            <input type="radio" name="sort" /> Discount
          </label>
        </div>

        <div className="filter-group">
          <h3 className="filter-subtitle">Categories</h3>
          <label className="checkbox-label">
            <input type="checkbox" /> mobiles
          </label>
          <label className="checkbox-label">
            <input type="checkbox" /> Electronics
          </label>
          <label className="checkbox-label">
            <input type="checkbox" /> Sports-Equipment
          </label>
          <label className="checkbox-label">
            <input type="checkbox" /> Fashion
          </label>
          <label className="checkbox-label">
            <input type="checkbox" /> Groceries
          </label>
        </div>

        <div className="filter-group">
          <h3 className="filter-subtitle">Gender</h3>
          <label className="checkbox-label">
            <input type="checkbox" /> Men
          </label>
          <label className="checkbox-label">
            <input type="checkbox" /> Women
          </label>
          <label className="checkbox-label">
            <input type="checkbox" /> Unisex
          </label>
        </div>
      </aside>

      {/* Main Grid */}
      <div className="admin-products-main">
        <h1 className="main-title">All Products</h1>
        
        <div className="admin-product-grid">
          {adminProducts.map(product => (
            <div key={product.id} className="admin-product-card">
              <div className="product-image-area">
                <Image src={product.image} alt={product.name} fill className="product-img" />
              </div>
              <div className="product-info-area">
                <h3 className="prod-name">{product.name}</h3>
                <p className="prod-desc">{product.description}</p>
                <div className="prod-pricing">
                  <span className="current-price">₹ {product.price}</span>
                  <span className="old-price">₹{product.originalPrice}</span>
                  <span className="discount">({product.discount})</span>
                </div>
                <button className="btn-outline-warning">Update</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
