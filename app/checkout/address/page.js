'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCheckout } from '@/context/CheckoutContext';
import { useCart } from '@/context/CartContext';
import './address.css';

export default function AddressPage() {
  const router = useRouter();
  const { cartItems } = useCart();
  const { address, setAddress } = useCheckout();
  
  const [formData, setFormData] = useState({
    fullName: address?.fullName || '',
    phone: address?.phone || '',
    pincode: address?.pincode || '',
    city: address?.city || '',
    state: address?.state || '',
    streetAddress: address?.streetAddress || ''
  });

  // If cart is empty, send them back to cart
  if (cartItems && cartItems.length === 0) {
    if(typeof window !== 'undefined') router.push('/cart');
    return null;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAddress(formData);
    router.push('/checkout/payment');
  };

  return (
    <div className="checkout-container container">
      <div className="checkout-card shadow-container">
        <div className="checkout-header">
          <h1 className="checkout-title">Shipping Address</h1>
          <p className="checkout-subtitle">Where should we deliver your order?</p>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input 
              type="text" 
              id="fullName" 
              name="fullName" 
              value={formData.fullName} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="pincode">Pincode</label>
              <input 
                type="text" 
                id="pincode" 
                name="pincode" 
                value={formData.pincode} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input 
                type="text" 
                id="city" 
                name="city" 
                value={formData.city} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="state">State</label>
            <input 
              type="text" 
              id="state" 
              name="state" 
              value={formData.state} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="streetAddress">Street Address / Area</label>
            <textarea 
              id="streetAddress" 
              name="streetAddress" 
              rows="3" 
              value={formData.streetAddress} 
              onChange={handleChange} 
              required 
            ></textarea>
          </div>

          <button type="submit" className="btn-continue">
            Continue to Payment
          </button>
        </form>
      </div>
    </div>
  );
}
