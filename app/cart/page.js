'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import './cart.css';

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  const totalMRP = cartItems.reduce((acc, item) => acc + (item.originalPrice * item.quantity), 0);
  const totalDiscount = cartItems.reduce((acc, item) => acc + ((item.originalPrice - item.price) * item.quantity), 0);
  const finalPrice = totalMRP - totalDiscount;

  if (cartItems.length === 0) {
    return (
      <div className="cart-container container empty-cart-state">
        <ShoppingBag size={64} className="empty-icon" />
        <h2>Your cart is empty!</h2>
        <p>Explore our wide selection and find something you like</p>
        <Link href="/" className="continue-shopping">Explore Products</Link>
      </div>
    );
  }

  return (
    <div className="cart-container container">
      <div className="cart-content shadow-container">
        
        {/* Left Column: Items */}
        <div className="cart-items-section">
          <h2 className="section-title">My Cart ({cartItems.length})</h2>
          
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-image-wrapper">
                  <img src={item.image} alt={item.name} className="item-image" />
                </div>
                
                <div className="item-details">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-desc">{item.description}</p>
                  
                  <div className="item-meta">
                    {item.size && <span className="meta-label">Size: <span className="meta-value">{item.size}</span></span>}
                    <span className="meta-label">Quantity: <span className="meta-value">{item.quantity}</span></span>
                  </div>
                  
                  <div className="item-price-wrapper">
                    <span className="item-price">₹ {item.price * item.quantity}</span>
                    <span className="item-original-price">₹ {item.originalPrice * item.quantity}</span>
                    <span className="item-discount">{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% off</span>
                  </div>
                  
                  <button className="remove-btn" onClick={() => removeFromCart(item.id, item.size)}>
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Price Details */}
        <div className="cart-summary-section">
          <h2 className="summary-title">Price Details</h2>
          <div className="summary-content">
            
            <div className="summary-row">
              <span className="summary-label">Total MRP:</span>
              <span className="summary-value">₹ {totalMRP}</span>
            </div>
            
            <div className="summary-row">
              <span className="summary-label">Discount on MRP:</span>
              <span className="summary-value success">- ₹ {totalDiscount}</span>
            </div>
            
            <div className="summary-row">
              <span className="summary-label">Delivery Charges:</span>
              <span className="summary-value success">+ ₹ 0</span>
            </div>
            
            <hr className="summary-divider" />
            
            <div className="summary-row total-row">
              <span className="summary-label">Final Price:</span>
              <span className="summary-value">₹ {finalPrice}</span>
            </div>

            <Link href="/checkout/address" className="checkout-btn" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
              Place order
            </Link>
          </div>
        </div>
        
      </div>
    </div>
  );
}
